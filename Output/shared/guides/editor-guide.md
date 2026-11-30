# Editor guide

How to review and publish recipes.

## The review queue
The Studio sidebar starts with:
- **Ready for review:** submitted by writers, waiting for you
- **Changes requested:** sent back, waiting for the writer
- **In progress:** still being written

## Reviewing
Open a recipe from **Ready for review**. Check:
- The story is the writer's own, and nothing is presented as tested that wasn't
- Quantities are numbers and units are consistent
- Every photo has alt text
- Nutrition is empty, or has a calculation method
- Categories, dietary labels and times are filled in

Use **Publish** at the bottom to put it live, or **Request changes** with a note
in the **Review** tab. Setting **Publication date** controls the date shown on
the site (and whether it appears; recipes without a publication date are not
listed).

## After publishing
The site rebuilds from published content. Until hosting is set up, rebuild
manually (see `Website/README.md`).

## Inviting writers
Sanity project settings → **Members** → Invite. On the Free plan, invite them
as Administrator (the only role that can edit) and keep your own email in
`SANITY_STUDIO_EDITOR_EMAILS` so only you see Publish. On the Growth plan,
invite them as **Contributor**.

## Site settings
**Site settings** in the sidebar holds the blog name, tagline, home page intro,
featured recipes, About page author and philosophy, and contact email.
**Collections** with "Show on home page" checked appear on the home page.
