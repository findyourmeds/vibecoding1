document.addEventListener('DOMContentLoaded', () => {
    // h1 태그 클릭 시 내용 변경 기능
    const heading = document.querySelector('h1');
    if (heading) {
        heading.addEventListener('click', () => {
            heading.textContent = '환영합니다!';
        });
    }
});
