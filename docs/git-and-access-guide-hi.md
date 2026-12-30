# MY SLOGAN — Git और GitHub Control Guide (हिंदी)

यह guide बताती है कि अपने कंप्यूटर से project update कैसे करना है और GitHub repository का access/control कैसे सुरक्षित रखना है।

Repository: https://github.com/royalraza0000-lgtm/my-slogan

## 1. पहली बार project अपने कंप्यूटर पर लाना

पहले Git और Node.js install करें। फिर Terminal / PowerShell में:

~~~bash
git clone https://github.com/royalraza0000-lgtm/my-slogan.git
cd my-slogan
~~~

अब project आपके कंप्यूटर में आ गया। VS Code में खोलने के लिए:

~~~bash
code .
~~~

अगर code . command काम न करे तो VS Code खोलकर File → Open Folder से my-slogan folder चुनें।

## 2. रोज़ाना code update करने का सही तरीका

काम शुरू करने से पहले GitHub के नए changes लें:

~~~bash
git pull origin main
~~~

Files में बदलाव करें, फिर:

~~~bash
git status
git add .
git commit -m "feat: describe your update"
git push origin main
~~~

| Command | काम |
|---|---|
| git status | कौन-सी files बदली हैं, देखना |
| git pull origin main | GitHub से latest changes लाना |
| git add . | सभी बदली files commit के लिए तैयार करना |
| git add path/to/file | सिर्फ एक file तैयार करना |
| git commit -m "message" | बदलाव का local snapshot बनाना |
| git push origin main | commit GitHub पर भेजना |
| git log --oneline -10 | हाल के commits देखना |
| git diff | अभी तक commit न हुए बदलाव देखना |
| git remote -v | GitHub remote URL देखना |
| git branch | local branches देखना |

GitHub पर push करने के लिए आपके account को repository पर Write access चाहिए।

## 3. नया feature सुरक्षित तरीके से बनाना (recommended)

सीधे main branch पर काम करने के बजाय feature branch बनाएं:

~~~bash
git pull origin main
git switch -c feat/login-page
~~~

अब code बदलें और commit करें:

~~~bash
git add .
git commit -m "feat: add login page"
git push -u origin feat/login-page
~~~

इसके बाद GitHub पर Pull Request बनाएं। Review और checks के बाद ही इसे main में merge करें।

अगली बार उसी branch पर लौटने के लिए:

~~~bash
git switch feat/login-page
~~~

## 4. किसी दूसरे developer को access देना

1. GitHub पर repository खोलें।
2. Settings → Collaborators (या Collaborators and teams) खोलें।
3. Add people पर क्लिक करें।
4. व्यक्ति का GitHub username डालें।
5. सही permission चुनें और invitation भेजें।

Permissions का अर्थ:

| Role | क्या कर सकता है |
|---|---|
| Read | code देख और clone कर सकता है |
| Triage | issues और pull requests manage कर सकता है, code push नहीं |
| Write | branch पर code push और PR बना सकता है |
| Maintain | repository manage कर सकता है, कुछ sensitive settings छोड़कर |
| Admin | repository settings और access सहित लगभग पूरा control |

सलाह: Developer को आम तौर पर Write access दें, Admin नहीं। किसी को access तभी दें जब आप उस व्यक्ति पर भरोसा करते हों।

## 5. किसी व्यक्ति का access हटाना

1. Repository → Settings → Collaborators खोलें।
2. Collaborator के सामने Remove access चुनें।
3. Removal confirm करें।

अगर repository किसी GitHub Organization के अंदर है तो organization/team permissions भी check करें। Fork या पहले से clone की गई public copy को access हटाने से वापस नहीं लिया जा सकता।

## 6. MY SLOGAN को अपने control में सुरक्षित रखना

- GitHub account पर Two-factor authentication (2FA) चालू रखें।
- Password या Personal Access Token किसी को न दें।
- Tokens को chat, source code या GitHub repository में कभी commit न करें।
- .env और real API keys को GitHub पर upload न करें। .gitignore में .env शामिल रखें।
- Repository Settings → Branches में main के लिए branch protection / ruleset लगाएं।
- जहाँ उपलब्ध हो, main पर direct push रोकें और Pull Request review अनिवार्य करें।
- कम-से-कम एक trusted account को recovery access देने की योजना रखें।
- GitHub account का email और recovery options सुरक्षित रखें।

## 7. अगर गलती से गलत code push हो जाए

पहले स्थिति देखें:

~~~bash
git status
git log --oneline -5
~~~

अगर commit GitHub पर push हो चुका है और उसे सुरक्षित तरीके से वापस करना है, तो:

~~~bash
git revert COMMIT_ID
git push origin main
~~~

COMMIT_ID की जगह गलत commit का ID डालें। इससे उल्टा बदलाव करने वाला नया commit बनेगा।

सावधानी: बिना समझे git reset --hard, git push --force या branch delete न करें। इससे आपका या दूसरे developer का काम खो सकता है।

## 8. Common problems

**Authentication failed:** GitHub credentials / browser sign-in / credential manager जाँचें। Account password को Git HTTPS password की तरह इस्तेमाल नहीं किया जाता; Git Credential Manager या सही token/SSH setup उपयोग करें।

**Push rejected / non-fast-forward:**

~~~bash
git pull --rebase origin main
git push origin main
~~~

अगर conflicts आएँ तो files में conflict ठीक करें, फिर:

~~~bash
git add .
git rebase --continue
git push origin main
~~~

**Permission denied:** GitHub में सही account से sign-in हैं या नहीं और repository में Write access है या नहीं जाँचें।

## 9. रोज़ याद रखने वाला छोटा command chart

~~~bash
cd my-slogan
git pull origin main
git status
git add .
git commit -m "feat: explain your change"
git push origin main
~~~

## Official help

- Git documentation: https://git-scm.com/doc
- GitHub Docs — Collaborators: https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/adding-or-removing-collaborators
- GitHub Docs — Branch protection: https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository
- GitHub Docs — 2FA: https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa

---
यह guide MY SLOGAN repository की शुरुआती अवस्था के लिए है। GitHub के menu labels plan और interface के अनुसार थोड़े बदल सकते हैं।
