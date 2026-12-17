# Product map

[Curriculum](../curriculum/journey/README.md) is the common destination from the homepage, an introduction, a lesson or an error page.

```mermaid
flowchart TD
    Home["Homepage"] -->|Explore| Index["Curriculum"]
    Home -->|Try the example| Sample["Choose where to read a saved profile"]
    Sample -->|Continue with this choice| Lesson["Lesson"]
    Index -->|Choose a topic| Intro["Optional introduction"]
    Intro -->|Start or choose any lesson| Lesson
    Index -->|Choose a lesson or closing incident| Lesson
    Direct["Shared link"] --> Lesson
    Home -->|Resume| Lesson
    Index -->|Resume| Lesson
    Lesson -->|Previous or next in the group| Lesson
    Lesson -->|Return to topic| Index
    Lesson -->|Report a bug| Draft["Review an email draft"]
    Lesson -->|Load interrupted| Recovery["Try again or return to Curriculum"]
    Recovery --> Lesson
    Recovery --> Index
    Missing["Unknown address"] --> Index
```

- **Direct entry** opens the requested lesson or section. Introductions and exercises are optional. The closing incident stands alone.
- **Resume** reopens the most recent successfully opened lesson from the beginning. Browsing, failed downloads and missing links leave the previous choice intact. With browser storage blocked the link lasts until reload.
- **Navigation** returns to the corresponding group on the same curriculum page. The final lesson of each discipline returns there.
- **Bookmarks** to a preview of a current lesson open the same lesson in the curriculum. Resume clears saved paths that no longer identify a lesson.

## Editorial handoff

Independent research → reviewed brief → written essay and motion plan → interactive lesson → learner feedback. A correction to the principle goes back to the brief. A confusing transition belongs to the lesson.
