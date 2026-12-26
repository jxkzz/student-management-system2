# Student Management System

**[Open the website](https://jxkzz.github.io/student-management-system2/)**

![The home page, where every student is a flower](pictures/home.png)

Designed and built by [jxkzz](https://github.com/jxkzz). It began as a second-semester Object-Oriented Programming project at Istanbul Gelişim University. This second version was built with the help of Claude, an AI coding assistant.

A school from kindergarten to grade 12: students, teachers, grades, attendance, timetable, homework, fees, library and more. The people in it are made up.

To run it yourself, download the files and open `index.html` in a browser. Nothing to install.

![Dark mode](pictures/dark.png)

## What is inside

- `css/style.css`: the look. The colours are the first lines.
- `js/models.js`: the classes (Person, Student, GraduatedStudent, Teacher, Course...).
- `js/school.js`: the logic (StudentManager with bubble sort and linear search, saving, grades).
- `js/sample-data.js`: the made-up school people see first.
- `js/ui.js`: shared pieces such as tables, forms and flowers.
- `js/app.js`: the menu, page changes and clicks.
- `js/pages/`: one file per page.
- `icons/`: the flower shown on the browser tab.
- `pictures/`: the pictures on this page.
- `original/`: the first version of the website.

## Add a page

1. Copy a small file such as `js/pages/notices.js` and give it a new `id`, `title` and `group`.
2. Add an icon with the same `id` to `ICONS` in `js/ui.js`.
3. Add its `<script>` line in `index.html`.

## Good to know

Records are saved only in your own browser. Use Settings to download a backup. There is no login, so do not use it for real students' private information.
