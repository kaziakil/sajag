# Performance and Deployment

## Server/Client Split
`page.tsx` routes load published catalog slices on the server and pass them to lightweight client interactive components (`LearnDirectoryClient`, `QuizzesClient`, `GlossaryClient`), preventing `server-only` leaks into browser bundles.
