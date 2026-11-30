import {useState} from 'react'
import {useDocumentOperation, type DocumentActionComponent, type DocumentActionProps} from 'sanity'

type Status = 'writing' | 'ready' | 'changes' | 'approved'

function statusOf(props: DocumentActionProps): Status {
  const doc = (props.draft ?? props.published) as {reviewStatus?: Status} | null
  return doc?.reviewStatus ?? 'writing'
}

function makeStatusAction(label: string, to: Status, show: (s: Status) => boolean, tone?: 'primary' | 'caution') {
  const Action: DocumentActionComponent = (props) => {
    const {patch} = useDocumentOperation(props.id, props.type)
    const [busy, setBusy] = useState(false)
    if (!show(statusOf(props))) return null
    return {
      label: busy ? 'Saving…' : label,
      tone,
      disabled: busy || !!patch.disabled,
      onHandle: () => {
        setBusy(true)
        patch.execute([{set: {reviewStatus: to}}])
        props.onComplete()
      },
    }
  }
  Action.displayName = `Set${to}Action`
  return Action
}

// For writers
export const SubmitForReviewAction = makeStatusAction(
  'Submit for review',
  'ready',
  (s) => s === 'writing' || s === 'changes',
  'primary',
)

// For the editor
export const RequestChangesAction = makeStatusAction('Request changes', 'changes', (s) => s === 'ready', 'caution')
