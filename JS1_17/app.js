// 'const'를 사용해 'skill'이라는 이름의 상수(변하지 않는 값)를 선언하고, "JavaScript"라는 문자열을 할당합니다.
// 이 변수는 사용자가 가진 기술을 의미합니다. 이 값을 "Python", "Swift" 등으로 바꾸어 테스트해볼 수 있습니다.
const skill = "JavaScript";
// const skill = prompt("스킬을 입력해주세요.");

// switch 문은 변수 'skill'의 값을 여러 'case'와 비교하여 일치하는 코드를 실행합니다.
// if-else if-else 문과 유사하지만, 특정 변수의 값에 따라 분기할 때 더 간결하게 사용할 수 있습니다.
switch (skill) {
  // case "Python": 'skill'의 값이 "Python"과 일치하는지 확인합니다.
  case "Python":
    // 일치하면 콘솔에 "뱀 스티커를 드릴게요."를 출력합니다.
    console.log("뱀 스티커를 드릴게요.");
    // break; 문은 switch 문을 즉시 종료시킵니다. 이게 없으면 다음 case까지 실행되어 원치 않는 결과가 나올 수 있습니다.
    break;

  // case "Swift": 'skill'의 값이 "Swift"와 일치하는지 확인합니다.
  case "Swift":
    // 일치하면 콘솔에 "사과 스티커를 드릴게요"를 출력합니다.
    console.log("사과 스티커를 드릴게요");
    break;

  // case "JavaScript": 'skill'의 값이 "JavaScript"와 일치하는지 확인합니다. (현재 이 조건이 참입니다.)
  case "JavaScript":
    // 일치하면 콘솔에 "JavaScript 로고 스티커를 드릴게요."를 출력합니다.
    console.log("JavaScript 로고 스티커를 드릴게요.");
    break;

  // default: 위의 어떤 case와도 일치하지 않을 경우 실행됩니다.
  default:
    // 콘솔에 "일반 스티커를 드릴게요."를 출력합니다.
    console.log("일반 스티커를 드릴게요.");
}
