# Search and Discovery

## Published-Only Filtering
`listPublishedAwareness` and `LearnDirectoryClient` filter by `status === "published"`, `contentType`, and keyword query, ensuring draft articles (`aw-draft-999`) never appear publicly.
