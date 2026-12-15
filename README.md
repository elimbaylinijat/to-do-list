# To-Do List

A simple task manager built with vanilla JavaScript. Add tasks, mark them as done, and delete them.

## Features

- Add a task via the **Add** button or by pressing **Enter**
- Delete a task with the **✕** button
- Mark a task as done by clicking on its text
- Counter of remaining (not done) tasks

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript (no frameworks, no libraries)

## What I Practiced

This project was built while learning DOM manipulation and events:

- Creating and appending elements (`createElement`, `append`)
- Removing elements (`remove`)
- Event delegation (one listener on the `<ul>` for all tasks)
- Working with classes (`classList.add`, `classList.toggle`, `classList.contains`)
- Keyboard events (`keydown`, `e.key === 'Enter'`)

## How It Works

1. **Add a task** — click "Add" or press Enter. The text is trimmed; empty input is ignored.
2. **Delete a task** — click the ✕ button. The click bubbles up to the `<ul>`, where a single delegated listener finds the closest `<li>` and removes it.
3. **Mark as done** — click on the task text. The `done` class toggles and the text gets crossed out.
4. **Counter** — the number of remaining (not done) tasks is recalculated after every change.