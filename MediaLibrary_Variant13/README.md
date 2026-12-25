# Медиа кітапхана — 13-нұсқа

Шағын жоба HTML, CSS және JavaScript арқылы жасалған. VS Code-та ашып, `index.html` файлын браузерде іске қосыңыз.

## Жоба мүмкіндіктері
- `MediaItem.durationSeconds` ұзақтықты санмен сақтайды, `format` файл форматын көрсетеді.
- `PlaylistService` логикасы: медиа элементін тізімге қосу және ойнату ретін ауыстыру.
- `getPlaybackUrl()` демо URL-ге токен және сапа параметрін қосады.
- `MediaType` мәндері: `AUDIO`, `VIDEO`, `PODCAST`; интерфейсте түрі бойынша сүзу бар.
- `demo-video.mp4` нақты видео файлы емес: Git-та бинарлық файл қақтығысын талқылауға арналған тапсырма үлгісі.

## Git тапсырмаларын орындау
PowerShell терминалын осы бумада ашыңыз:

```bash
git init
git add .
git commit -m "Бастапқы медиа кітапхана жобасы"
git branch -M main

git switch -c feature/media-model
```
`script.js` ішіндегі медиа объектілерінде `durationSeconds` және `format` өрістері бар екенін тексеріп, commit жасаңыз:
```bash
git add script.js
git commit -m "MediaItem duration және format қосылды"
git switch main
git switch -c feature/playlist-service
```
`addToPlaylist()` және `moveItem()` функцияларын қарап, қажет өзгеріс енгізіп, commit жасаңыз:
```bash
git add script.js
git commit -m "PlaylistService қосылды"
git switch main
git merge feature/media-model
git merge feature/playlist-service
git log --oneline --graph --all
git status
```

## Қақтығысты әдейі жасау және шешу
1. `main` тармағында `script.js` ішіндегі `getPlaybackUrl()` функциясының статус мәтінін өзгертіп, commit жасаңыз.
2. `feature/playback-settings` тармағын ашып, сол функцияның бір жолын басқа мазмұнға өзгертіп commit жасаңыз.
3. `main` тармағына қайтып, `git merge feature/playback-settings` орындаңыз. Бір жолды екі тармақ әртүрлі өзгерткенде conflict шығуы мүмкін.
4. VS Code файлында `<<<<<<<`, `=======`, `>>>>>>>` маркерлерін тауып, дұрыс нұсқаны немесе екі талапты біріктіретін шешімді қалдырыңыз. Маркерлерді жойыңыз.
5. Тексеріңіз және merge-ді аяқтаңыз:

```bash
git status
git add script.js
git commit -m "Playback conflict шешілді"
git log --oneline --graph --all
```

## 13-нұсқаның тапсырмаларына сәйкестігі
1. `durationSeconds` сандық өрісі және `format` өрісі — MediaItem моделі.
2. `addToPlaylist()` және `moveItem()` — тізімге қосу/ретін өзгерту.
3. `getPlaybackUrl()` токен және сапа параметрін қосады.
4. `AUDIO`, `VIDEO`, `PODCAST` типтері және сүзгі.
5. Бинарлық видео файлдың орнына README-де Git LFS/сыртқы сақтау қажеттігін бағалау тақырыбы берілген.

Ескерту: бұл шағын демонстрациялық веб-жоба, серверге шынайы медиа жүктемейді және нақты файлдарды ойнатпайды. Playback URL тек мысал ретінде көрсетіледі.
