# Product map

[Curriculum](../curriculum/journey/README.md) is the common destination from the homepage, an introduction, a lesson, a practice recap or an error page.

```mermaid
flowchart TD
    Home["Homepage"] -->|Explore| Index["Curriculum"]
    Home -->|Try the example| Sample["Choose where to read a saved profile"]
    Sample -->|Continue with this choice| Lesson["Lesson"]
    Index -->|Choose a topic| Intro["Optional introduction"]
    Intro -->|Start or choose any lesson| Lesson
    Index -->|Choose a lesson or closing incident| Lesson
    Index -->|Additional practice| Practice["Two practice sets"]
    Practice --> Lesson
    Direct["Shared link"] --> Lesson
    Home -->|Resume| Lesson
    Index -->|Resume| Lesson
    Lesson -->|Previous or next in the group| Lesson
    Lesson -->|Return to topic| Index
    Lesson -->|End of a practice set| Recap["Practice recap and credits"]
    Recap --> Index
    Lesson -->|Report a bug| Draft["Review an email draft"]
    Lesson -->|Load interrupted| Recovery["Try again or return to Curriculum"]
    Recovery --> Lesson
    Recovery --> Index
    Missing["Unknown address"] --> Index
```

- **Direct entry** opens the requested lesson or section. Introductions and exercises are optional. The closing incident stands alone.
- **Resume** reopens the most recent successfully opened lesson from the beginning. Browsing, failed downloads and missing links leave the previous choice intact. With browser storage blocked the link lasts until reload.
- **Navigation** returns to the corresponding group on the same curriculum page. The final lesson of each main discipline currently returns there. The two practice sets have their own recaps and credits.
- **Bookmarks** to the former indexes and lesson addresses still open the equivalent content. Existing numbered practice links keep their IDs. Numbers shown to readers describe the order within a set.

## Editorial handoff

Independent research → reviewed brief → written essay and motion plan → interactive lesson → learner feedback. A correction to the principle goes back to the brief. A confusing transition belongs to the lesson.
