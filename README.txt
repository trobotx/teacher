하늘 정보교실
압축을 풀고 index.html을 엽니다. GitHub Pages에는 index.html이 게시 폴더 바로 아래에 오도록 다섯 HTML 파일과 assets 폴더를 함께 올립니다.
교사 이름과 소개는 profile.html, 자료는 index.html의 details 블록, 게임은 game.html의 article, 안내는 about.html에서 편집하세요. 공통 스타일은 assets/style.css에 있습니다.
Supabase 연결 계획
materials 테이블 후보 필드: id, category, title, body, published_at, author_id. 첨부 파일은 별도 테이블에 material_id, storage_path, filename을 두고 비공개 Storage와 연결합니다.
교사 로그인 후 material-editor 템플릿을 복제해 등록 화면을 만듭니다. 데이터와 파일 접근 권한은 각각 RLS로 검증하고 교사만 쓰기, 학생은 게시된 항목만 읽도록 설계합니다. 관리자 비밀 키를 HTML에 넣지 마세요.
games 목록에 제목, 설명, 공개 여부와 실행 주소를 연결합니다. 현재 DB, 인증, 나머지 세 게임 및 업로드 코드는 포함되지 않습니다.
하늘 블록은 game.html에서 sky-blocks.html로 연결되며 assets/blocks.js가 필요합니다.
