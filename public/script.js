async function 상태불러오기() {

    let 결과 = await fetch('/score');
    let 데이터 = await 결과.json();

    화면업데이트(데이터);
}

function 화면업데이트(데이터) {

    document.getElementById('돈').innerText =
        '돈: ' + 데이터.돈;

    document.getElementById('재료').innerHTML =
        '🍚 밥: ' + 데이터.밥 + '<br>' +
        '🌿 김: ' + 데이터.김 + '<br>' +
        '🥬 단무지: ' + 데이터.단무지;
}

async function 김밥만들기() {

    let 결과 = await fetch('/add');
    let 데이터 = await 결과.json();

    화면업데이트(데이터);
}

async function 재료구매() {

    let 결과 = await fetch('/buy');
    let 데이터 = await 결과.json();

    화면업데이트(데이터);
}

async function 점수저장() {

    let 이름 =
        document.getElementById('이름').value;

    await fetch(
        '/saveScore?name=' +
        encodeURIComponent(이름)
    );

    랭킹불러오기();
}

async function 랭킹삭제() {

    if (!confirm("정말 랭킹을 모두 삭제할까요?")) {
        return;
    }

    await fetch('/clearRanking');

    랭킹불러오기();
}

async function 랭킹불러오기() {

    let 결과 = await fetch('/ranking');
    let 데이터 = await 결과.json();

    let html = '';

    for (let i = 0; i < 데이터.length; i++) {

        html +=
            '<li>' +
            데이터[i].name +
            ' - ' +
            데이터[i].score +
            '점</li>';
    }

    document.getElementById('랭킹').innerHTML =
        html;
}

상태불러오기();
랭킹불러오기();