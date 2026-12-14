# 전서현 Portfolio

빌드가 필요 없는 **정적 사이트**예요. (HTML + CSS + JS + 이미지 + 폰트)

```
index.html      메인 페이지 (프로젝트 내용은 여기서 수정)
css/style.css   디자인 시스템 (색, 글자, 격자)
js/main.js      스크롤 효과 / 이미지 확대
img/            이미지 (webp)
fonts/          나눔스퀘어라운드, 소요단풍체, 지마켓산스, SUITE (사이트 안에 포함) + Ohno Softie, 퍼즐리 현굴림 (Adobe Fonts 스크립트로 불러옴, 인터넷 필요)
vercel.json     Vercel 설정 (건드릴 필요 없음)
```

## GitHub → Vercel 올리는 법
### 1) GitHub에 올리기
1. github.com 로그인 → 오른쪽 위 **+ → New repository**
2. 이름 `portfolio` → **Public** → **Create repository**
3. **uploading an existing file** 클릭
4. 이 폴더 **안의 내용물**(index.html, css, js, img, fonts, vercel.json …)을 전부 드래그해서 올리기
   (index.html이 맨 바깥에 보여야 해요)
   ※ 파일이 많으면 한 번에 안 올라갈 수 있어요. 그럴 땐 img, fonts 폴더를 나눠서 올려도 돼요.
5. **Commit changes**

### 2) Vercel로 배포하기
1. vercel.com → **Continue with GitHub**
2. **Add New… → Project** → `portfolio` 옆 **Import**
3. 설정은 바꾸지 말고 **Deploy**
4. `xxxx.vercel.app` 주소가 나오면 끝

### 3) 수정할 때
GitHub에서 파일을 고치고 Commit하면 Vercel이 자동으로 다시 배포해요.

## 영상은 여기에 넣지 마세요
GitHub는 100MB 넘는 파일이 안 올라가요. 모션 영상은 나중에 압축하거나 외부에 올려서 연결할게요.
