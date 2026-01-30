// 간단한 인터랙션 스크립트
function doHandShake() {
    const icon = document.getElementById('hand-icon');
    
    // 악수 아이콘 흔들기 애니메이션
    icon.style.animation = 'shake 0.5s ease';
    
    // 애니메이션 끝나면 초기화
    setTimeout(() => {
        icon.style.animation = 'none';
        alert("🤝 환영합니다!\n아티스트와 기획자의 매칭을 시작합니다.");
    }, 500);
}

