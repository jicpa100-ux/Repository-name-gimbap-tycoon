async function 김밥만들기() {
    let 결과 = await fetch('/add');
    let 데이터 = await 결과.json();

    document.getElementById('돈').innerText =
        '돈: ' + 데이터.돈;

    document.getElementById('재료').innerHTML =
        '🍚 밥: ' + 데이터.밥 + '<br>' +
        '🌿 김: ' + 데이터.김 + '<br>' +
        '🥬 단무지: ' + 데이터.단무지;
}