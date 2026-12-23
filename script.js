// 2026/01 Daisuke Komori

'use strict';

const a01 = document.getElementById("01");
const a02 = document.getElementById('02');
const a03 = document.getElementById('03');
const a04 = document.getElementById('04');
const a05 = document.getElementById('05');
const a06 = document.getElementById('06');
const a07 = document.getElementById('07');
const a08 = document.getElementById('08');
const a09 = document.getElementById('09');

a01.addEventListener('click', (e) => {
    e.preventDefault();
    // 新しいウィンドウで開く
    window.open('01_生産本部工場長.pdf', '生産本部工場長', '_blank', 'noopener,noreferrer');
    return false;
});

a02.addEventListener('click', (e) => {
    e.preventDefault();
    window.open('02_TPS、モノ技、生産_部長.pdf', 'TPS、モノ技、生産_部長', '_blank', 'noopener,noreferrer');
    return false;
});

a03.addEventListener('click', (e) => {
    e.preventDefault();
    window.open('03_エンジン・駆動生技.pdf', 'エンジン・駆動生技','_blank', 'noopener,noreferrer');
    return false;
});

a04.addEventListener('click', (e) => {
    e.preventDefault();
    window.open('04_衣浦工場統括部.pdf', '衣浦工場統括部', '_blank', 'noopener,noreferrer');
    return false;
});

a05.addEventListener('click', (e) => {
    e.preventDefault();
    window.open('05_衣浦品管.pdf', '衣浦品管','_blank', 'noopener,noreferrer');
    return false;
});

a06.addEventListener('click', (e) => {
    e.preventDefault();
    window.open('06_衣浦鋳鍛.pdf', '衣浦鋳鍛','_blank', 'noopener,noreferrer');
    return false;
});

a07.addEventListener('click', (e) => {
    e.preventDefault();
    window.open('07_衣浦1TM製造.pdf', '衣浦1TM_製造','_blank', 'noopener,noreferrer');
    return false;
});

a08.addEventListener('click', (e) => {
    e.preventDefault();
    window.open('08_衣浦1TM技室.pdf', '衣浦1TM_技室','_blank', 'noopener,noreferrer');
    return false;
});

a09.addEventListener('click', (e) => {
    e.preventDefault();
    window.open('09_衣浦2TM.pdf', '衣浦2TM','_blank', 'noopener,noreferrer');
    return false;
});
