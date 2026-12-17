# Пошаговая загрузка на GitHub

1. На https://github.com нажмите **New repository**, назовите репозиторий `javascript-labs`. Не создавайте README и .gitignore на сайте.
2. Распакуйте ZIP и откройте папку `GitHub_Лабораторные_2_и_8` в VS Code (**File → Open Folder**).
3. Откройте терминал (**Terminal → New Terminal**) и выполните:

```bash
git init
git add .
git commit -m "Добавлены лабораторные работы 2 и 8"
git branch -M main
git remote add origin https://github.com/ВАШ_ЛОГИН/javascript-labs.git
git push -u origin main
```

В URL замените `ВАШ_ЛОГИН` своим логином. Скопировать точный URL можно на GitHub через **Code → HTTPS**.

## Ветки из задания №2

Создать develop:
```bash
git switch -c develop
git push -u origin develop
```

Создать личную ветку (замените ivan на своё имя латиницей):
```bash
git switch -c feature/ivan
git push -u origin feature/ivan
```

## Pull Request

1. На GitHub откройте **Pull requests → New pull request**.
2. Для первого PR выберите **base: develop**, **compare: feature/ivan**.
3. Нажмите **Create pull request**, проверьте изменения и выполните Merge (если преподаватель не назначил ревьюера).
4. Затем создайте второй PR: **base: main**, **compare: develop**, и выполните Merge.

## Последующие изменения

Находясь в нужной ветке:
```bash
git add .
git commit -m "Обновлён код лабораторных"
git push
```

Полезные команды:
```bash
git status
git branch -a
git log --oneline
```
