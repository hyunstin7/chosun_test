// 이 프로젝트의 유일한 문제 데이터 파일입니다. index.html은 이 파일만 불러옵니다.
// 기존 과목 150문항 유지 + 넥사크로(7교시) 30문항 = 총 180문항.
// 넥사크로: 예제 코드 빈칸 3개를 묶은 4지선다 23문항 + 보충 4지선다 7문항.
// c: 보기 4개, a: 정답 보기의 0-based 인덱스, ex: 보기별 해설.
// code / choiceParts / completedCode는 코드 빈칸 객관식의 표시용 메타데이터입니다.
// 문제 ID는 이전 3칸 입력형과 같게 유지하여 해당 문제의 오답 기록을 이어갑니다.
window.questions = {
  "데이터베이스 활용": [
    {
      "id": 1,
      "type": "mc",
      "q": "1장 01  다음 SQL 명령어 중에서 DDL이 아닌 것은 무엇인가?",
      "c": [
        "CREATE",
        "SELECT",
        "DROP",
        "ALTER"
      ],
      "a": 1,
      "ex": [
        "CREATE는 테이블 등 데이터베이스 객체를 정의하는 DDL입니다.",
        "SELECT는 데이터를 조회하는 DML 계열 명령으로, DDL이 아닙니다.",
        "DROP은 객체를 삭제하는 DDL입니다.",
        "ALTER는 객체 구조를 변경하는 DDL입니다."
      ]
    },
    {
      "id": 2,
      "type": "mc",
      "q": "1장 02  다음 SQL 명령어 중에서 DCL은 무엇인가?",
      "c": [
        "GRANT",
        "COMMIT",
        "ALTER",
        "ROLLBACK"
      ],
      "a": 0,
      "ex": [
        "GRANT는 사용자에게 권한을 부여하는 DCL입니다.",
        "COMMIT은 트랜잭션 변경 사항을 확정하는 TCL입니다.",
        "ALTER는 객체 구조를 변경하는 DDL입니다.",
        "ROLLBACK은 트랜잭션을 되돌리는 TCL입니다."
      ]
    },
    {
      "id": 3,
      "type": "mc",
      "q": "1장 03  조직에 필요한 정보를 얻기 위해 논리적으로 연관된 데이터를 모아 구조적으로 통합해 놓은 것을 무엇이라고 하는가?",
      "c": [
        "데이터베이스",
        "데이터베이스 시스템",
        "데이터베이스 관리 시스템",
        "데이터 모델"
      ],
      "a": 0,
      "ex": [
        "데이터베이스는 관련된 데이터를 체계적으로 통합한 집합입니다.",
        "데이터베이스 시스템은 DB, DBMS, 사용자 등을 포괄하는 체계입니다.",
        "DBMS는 데이터베이스를 생성·관리하는 소프트웨어입니다.",
        "데이터 모델은 데이터의 구조·관계 등을 기술하는 모델입니다."
      ]
    },
    {
      "id": 4,
      "type": "mc",
      "q": "1장 04  다음 설명 중 옳은 것은 무엇인가?",
      "c": [
        "의미가 더 이상 분리되지 않는 최소의 데이터 단위를 레코드(Record)라고 한다.",
        "테이블은 반드시 1개 이상의 열과 1개 이상의 행으로 구성되어야 한다.",
        "복잡한 데이터도 하나의 테이블에 저장하는 것이 바람직하다.",
        "SQL은 데이터 연산에 대한 처리 과정이 절차적이지 않으며 집합 단위로 처리된다."
      ],
      "a": 3,
      "ex": [
        "더 나눌 수 없는 최소 단위는 일반적으로 필드(속성) 또는 원자값입니다. 레코드는 여러 필드로 구성됩니다.",
        "테이블은 열을 정의하더라도 데이터가 없는 0행 상태일 수 있습니다.",
        "모든 데이터를 하나의 테이블에 넣으면 중복과 이상 현상이 생길 수 있습니다.",
        "SQL은 원하는 결과를 선언하며 여러 행을 집합 단위로 처리합니다. PDF 정답 ④입니다."
      ]
    },
    {
      "id": 5,
      "type": "mc",
      "q": "2장 01  다음 중 PDF에서 다루는 MySQL 집합 연산자는 무엇인가?",
      "c": [
        "UNION",
        "INTERSECT",
        "MINUS",
        "EXCEPT"
      ],
      "a": 0,
      "ex": [
        "UNION은 두 SELECT 결과를 결합하는 집합 연산자입니다.",
        "교재에서 MySQL 집합 연산자의 정답으로 지정하지 않은 보기입니다. (최신 버전에서는 INTERSECT 지원 여부가 달라질 수 있습니다.)",
        "MINUS는 Oracle에서 사용하는 차집합 연산 표기이며, MySQL에서는 사용하지 않습니다.",
        "교재에서 정답으로 선택하지 않은 보기입니다. (최신 버전에서는 EXCEPT 지원 여부가 달라질 수 있습니다.)"
      ]
    },
    {
      "id": 6,
      "type": "mc",
      "q": "2장 02  다음 중 정수 나누기를 나타내는 연산자는 무엇인가?",
      "c": [
        "/",
        "DIV",
        "//",
        "MOD"
      ],
      "a": 1,
      "ex": [
        "/는 일반 나눗셈입니다.",
        "DIV는 MySQL 정수 나눗셈 연산자입니다.",
        "//는 MySQL의 정수 나눗셈 연산자가 아닙니다.",
        "MOD는 나눗셈의 나머지를 구합니다."
      ]
    },
    {
      "id": 7,
      "type": "mc",
      "q": "2장 03  다음 중 문법상 오류가 없는 SQL 문장은 무엇인가?",
      "c": [
        "SELECT * FROM 고객\nORDER BY 고객번호\nWHERE 도시 <> '서울특별시';",
        "SELECT 지역, DISTINCT 도시\nFROM 고객;",
        "SELECT * FROM 고객\nWHERE 고객번호 LIKE '_A_C_';",
        "SELECT 고객번호 고객 번호 FROM 고객;"
      ],
      "a": 2,
      "ex": [
        "WHERE가 ORDER BY보다 먼저 나와야 하므로 절 순서가 잘못되었습니다.",
        "DISTINCT는 SELECT 바로 뒤에 놓아야 합니다.",
        "LIKE의 _는 한 글자 와일드카드입니다. PDF 정답 ③의 올바른 SQL 형식입니다.",
        "별칭을 두 단어로 사용하려면 따옴표 처리 등이 필요합니다. 원문 표기가 문법에 맞지 않습니다."
      ]
    },
    {
      "id": 8,
      "type": "mc",
      "q": "2장 04  마일리지가 1,000점 미만이거나 10,000점 초과인 고객의 모든 정보를 조회하려고 한다. 다음 중 오류가 발생하는 문장은 무엇인가?",
      "c": [
        "SELECT * FROM 고객\nWHERE 마일리지 < 1000 OR 마일리지 > 10000;",
        "SELECT * FROM 고객\nWHERE NOT (마일리지 >= 1000 AND 마일리지 <= 10000);",
        "SELECT * FROM 고객\nWHERE 마일리지 NOT BETWEEN 1000 AND 10000;",
        "SELECT * FROM 고객\nWHERE 마일리지 NOT BETWEEN 1000 OR 10000;"
      ],
      "a": 3,
      "ex": [
        "두 범위 조건을 OR로 연결한 올바른 문장입니다.",
        "범위 안에 있는 고객을 NOT으로 부정해 바깥 범위를 조회합니다.",
        "NOT BETWEEN은 지정된 양 끝 구간 밖의 값을 찾습니다.",
        "BETWEEN 구문의 두 경계값은 AND로 연결해야 하며 OR는 문법 오류입니다."
      ]
    },
    {
      "id": 9,
      "type": "mc",
      "q": "2장 05  다음 두 SQL 문장 중 오류가 발생하는 것은 무엇인가? (원문 2개 문장을 포함한 4지선다)",
      "c": [
        "SELECT 담당자명 이름, 마일리지 포인트\nFROM 고객 WHERE 포인트 >= 1000;",
        "SELECT 담당자명 이름, 마일리지 포인트\nFROM 고객 ORDER BY 포인트 DESC;",
        "SELECT 담당자명 AS 이름, 마일리지 AS 포인트\nFROM 고객 ORDER BY 포인트 DESC;",
        "SELECT 담당자명 이름, 마일리지 포인트\nFROM 고객;"
      ],
      "a": 0,
      "ex": [
        "SELECT에서 지정한 별칭 포인트는 같은 쿼리의 WHERE 절에서 바로 사용할 수 없어 오류가 발생합니다. PDF 정답 ①입니다.",
        "ORDER BY 절에서는 SELECT 별칭 포인트를 사용할 수 있습니다.",
        "AS로 만든 SELECT 별칭도 ORDER BY에서 참조할 수 있습니다.",
        "SELECT에서 이름·포인트라는 별칭을 지정하는 자체는 가능합니다."
      ]
    },
    {
      "id": 10,
      "type": "mc",
      "q": "2장 06  다음 UNION SQL 중 오류가 발생하지 않는 것은 무엇인가?",
      "c": [
        "SELECT 고객회사명, 마일리지 FROM 고객\nUNION\nSELECT 제품명, 단가 FROM 제품;",
        "SELECT 고객회사명, 마일리지 FROM 고객 WHERE 도시 = '경주시'\nUNION\nSELECT 마일리지, 고객회사명 FROM 고객 WHERE 도시 = '오산시';",
        "SELECT 담당자명, 고객회사명, 마일리지 FROM 고객 WHERE 도시 <> '경주시'\nUNION\nSELECT 담당자명, 고객회사명 FROM 고객 WHERE 마일리지 >= 10000;",
        "SELECT 고객회사명, 마일리지 FROM 고객\nUNION\nSELECT 제품명, 단가, 재고 FROM 제품;"
      ],
      "a": 0,
      "ex": [
        "UNION 양쪽 결과 열 개수(2개)가 같고 대응하는 자료형도 호환됩니다. PDF 정답 ①입니다.",
        "이 보기는 UNION 양쪽 SELECT의 열 개수가 2개와 3개로 다릅니다. PDF 원문 ②는 열의 순서만 달라 실제 MySQL에서 실행될 수 있으므로 학습 혼동을 피하려고 3열로 재구성했습니다.",
        "첫 SELECT는 3열, 두 번째 SELECT는 2열이라 UNION 열 개수가 맞지 않습니다.",
        "한쪽은 2열, 다른 쪽은 3열이라 UNION 열 개수가 맞지 않습니다. (추가 함정 보기)"
      ]
    },
    {
      "id": 11,
      "type": "mc",
      "q": "2장 실습 01  [제품] 한빛무역에서 취급하는 제품 중에서 이름에 ‘주스’가 포함된 제품의 모든 정보를 조회하는 SQL은?",
      "c": [
        "SELECT * FROM 제품 WHERE 제품명 LIKE '%주스%';",
        "SELECT * FROM 제품 WHERE 제품명 = '주스';",
        "SELECT 제품명 FROM 제품 WHERE 제품명 LIKE '%주스%';",
        "SELECT * FROM 제품 WHERE 제품명 LIKE '주스%';"
      ],
      "a": 0,
      "ex": [
        "LIKE 양쪽의 %는 앞뒤에 어떤 문자열이 와도 됨을 의미하고, *은 모든 열을 조회합니다.",
        "이름이 정확히 주스인 제품만 조회합니다.",
        "제품명 열만 조회하므로 모든 정보가 아닙니다.",
        "주스로 시작하는 이름만 조회해 앞부분에 다른 단어가 있는 제품을 놓칩니다."
      ]
    },
    {
      "id": 12,
      "type": "mc",
      "q": "2장 실습 02  [제품] 단가가 5,000원 이상 10,000원 이하이고 제품명에 ‘주스’가 포함된 제품을 조회하는 SQL은?",
      "c": [
        "SELECT * FROM 제품 WHERE 제품명 LIKE '%주스%' AND 단가 BETWEEN 5000 AND 10000;",
        "SELECT * FROM 제품 WHERE 제품명 LIKE '%주스%' OR 단가 BETWEEN 5000 AND 10000;",
        "SELECT * FROM 제품 WHERE 제품명 LIKE '%주스%' AND 단가 > 5000 AND 단가 < 10000;",
        "SELECT * FROM 제품 WHERE 제품명 LIKE '%주스%' AND 단가 BETWEEN 10000 AND 5000;"
      ],
      "a": 0,
      "ex": [
        "제품명 조건과 가격 범위를 AND로 함께 제한하며 BETWEEN은 양 끝을 포함합니다.",
        "OR를 사용하면 두 조건 중 하나만 만족해도 조회되어 범위가 넓어집니다.",
        "5,000원과 10,000원인 제품을 제외합니다.",
        "BETWEEN의 하한·상한 순서가 바뀌어 의도한 범위를 찾지 못합니다."
      ]
    },
    {
      "id": 13,
      "type": "mc",
      "q": "2장 실습 03  [제품] 제품번호가 1, 2, 4, 7, 11, 20인 제품의 모든 정보를 보이는 SQL은?",
      "c": [
        "SELECT * FROM 제품 WHERE 제품번호 IN (1, 2, 4, 7, 11, 20);",
        "SELECT * FROM 제품 WHERE 제품번호 IN (1, 2, 4, 7, 11);",
        "SELECT * FROM 제품 WHERE 제품번호 BETWEEN 1 AND 20;",
        "SELECT * FROM 제품 WHERE 제품번호 = (1, 2, 4, 7, 11, 20);"
      ],
      "a": 0,
      "ex": [
        "제시된 6개 제품번호를 모두 IN 목록에 넣었습니다. PDF의 예시 답안에는 20이 빠져 있으므로 문제 지문 기준으로 보완했습니다.",
        "PDF에 인쇄된 SQL이지만 지문의 제품번호 20이 누락되어 조건을 모두 충족하지 못합니다.",
        "1~20의 모든 번호가 포함되어 지정한 6개보다 많은 제품을 조회합니다.",
        "여러 값을 비교할 때는 =가 아니라 IN을 사용해야 합니다."
      ]
    },
    {
      "id": 14,
      "type": "mc",
      "q": "2장 실습 04  [제품] 재고금액(단가 × 재고)이 높은 상위 10개의 제품번호, 제품명, 단가, 재고, 재고금액을 조회하는 SQL은?",
      "c": [
        "SELECT 제품번호, 제품명, 단가, 재고, 단가 * 재고 재고금액\nFROM 제품 ORDER BY 5 DESC LIMIT 10;",
        "SELECT 제품번호, 제품명, 단가, 재고, 단가 * 재고 재고금액\nFROM 제품 ORDER BY 5 ASC LIMIT 10;",
        "SELECT 제품번호, 제품명, 단가, 재고, 단가 * 재고 재고금액\nFROM 제품 ORDER BY 3 DESC LIMIT 10;",
        "SELECT 제품번호, 제품명, 단가, 재고, 단가 * 재고 재고금액\nFROM 제품 ORDER BY 5 DESC LIMIT 5;"
      ],
      "a": 0,
      "ex": [
        "5번째 선택 열인 재고금액을 내림차순 정렬하여 상위 10건을 반환합니다. PDF SQL과 같습니다.",
        "ASC는 재고금액이 낮은 제품부터 정렬합니다.",
        "3번째 열인 단가로 정렬하므로 재고금액 순서가 아닙니다.",
        "상위 5건만 반환해 요구한 10건이 아닙니다."
      ]
    },
    {
      "id": 15,
      "type": "mc",
      "q": "3장 01  다음 쿼리의 실행 결과로 옳은 것은 무엇인가? (MySQL의 UTF-8/utf8mb4 기준)\nSELECT CHAR_LENGTH('데이터'), LENGTH('데이터');",
      "c": [
        "3, 9",
        "3, 6",
        "6, 9",
        "6, 6"
      ],
      "a": 0,
      "ex": [
        "CHAR_LENGTH는 글자 수 3, LENGTH는 UTF-8 한글 3글자 × 3바이트 = 9를 반환합니다. PDF는 ②를 빨간 정답으로 표시했지만 UTF-8/utf8mb4에서는 ①이 맞습니다.",
        "PDF에 정답으로 표시된 값이지만 한글 3글자의 UTF-8 바이트 길이는 6이 아닌 9입니다.",
        "한글 ‘데이터’는 6글자가 아니라 3글자입니다.",
        "글자 수도 바이트 수도 맞지 않습니다."
      ]
    },
    {
      "id": 16,
      "type": "mc",
      "q": "3장 02  다음 쿼리의 실행 결과로 옳은 것은 무엇인가?\nSELECT SUBSTRING_INDEX('165.134.87.132', '.', -2);",
      "c": [
        "165.134",
        "134",
        "87",
        "87.132"
      ],
      "a": 3,
      "ex": [
        "맨 앞에서 2개 구간인 값입니다. -2는 뒤에서 구간을 셉니다.",
        "두 번째 구간만 추출한 값입니다.",
        "뒤에서 두 번째 구간만 추출한 값입니다.",
        "구분자 점(.)을 기준으로 뒤쪽 두 구간을 반환하므로 87.132입니다."
      ]
    },
    {
      "id": 17,
      "type": "mc",
      "q": "3장 03  다음 함수 중 찾고 싶은 문자열의 위치 값을 보여주는 함수가 아닌 것은 무엇인가?",
      "c": [
        "FIELD()",
        "FIND_IN_SET()",
        "INSTR()",
        "ELT()"
      ],
      "a": 3,
      "ex": [
        "FIELD는 지정된 값의 목록 내 위치(인덱스)를 반환합니다.",
        "FIND_IN_SET은 쉼표 구분 문자열 목록에서 찾는 값의 위치를 반환합니다.",
        "INSTR은 부분 문자열이 시작되는 위치를 반환합니다.",
        "ELT는 위치를 입력받아 그 위치의 문자열을 돌려주는 함수이므로 기능이 반대입니다."
      ]
    },
    {
      "id": 18,
      "type": "mc",
      "q": "3장 04  현재 시각부터 500시간 후의 날짜와 시간을 ADDDATE로 구할 때 올바른 설명은?\nSELECT ADDDATE((A), INTERVAL (B) (C));\n(원본에서 복수로 표시된 정답을 단일선택으로 재구성)",
      "c": [
        "(A) CURDATE() (B) 500 (C) HOUR만 정답이다.",
        "(A) SYSDATE() (B) 500 (C) HOUR와 (A) NOW() (B) 500 (C) HOUR가 모두 가능하다.",
        "(A) NOW() (B) HOUR (C) 500만 정답이다.",
        "(A) CURDATE() (B) HOUR (C) 500과 (A) NOW() (B) HOUR (C) 500이 모두 가능하다."
      ],
      "a": 1,
      "ex": [
        "CURDATE는 날짜만 반환하며 현재 시각 자체를 유지하지 않습니다.",
        "SYSDATE와 NOW는 모두 현재 날짜·시각을 반환하고 INTERVAL 500 HOUR로 500시간을 더할 수 있습니다. PDF에서도 원래 보기 ②와 ③이 모두 빨간색입니다.",
        "INTERVAL은 수량 뒤에 시간 단위(HOUR)를 써야 합니다.",
        "INTERVAL의 수량·단위 순서가 뒤집혀 문법에 맞지 않습니다."
      ]
    },
    {
      "id": 19,
      "type": "mc",
      "q": "3장 05  다음 쿼리의 실행 결과로 옳은 것은 무엇인가?\nSELECT IFNULL(128/0, '오류'), NULLIF(1 + 2, 3), NULLIF(1 + 2, 5);",
      "c": [
        "'오류', NULL, 3",
        "0, NULL, 3",
        "'오류', 3, 3",
        "0, 3, 3"
      ],
      "a": 0,
      "ex": [
        "0으로 나누면 NULL로 처리되는 설정에서는 IFNULL이 오류를 반환하고, NULLIF(3,3)은 NULL, NULLIF(3,5)는 3입니다. PDF 정답 ①입니다.",
        "IFNULL(128/0, 오류)는 오류 문자열이며 0이 아닙니다.",
        "NULLIF(3,3)은 3이 아니라 NULL입니다.",
        "IFNULL과 NULLIF의 결과가 모두 맞지 않습니다."
      ]
    },
    {
      "id": 20,
      "type": "mc",
      "q": "3장 06  다음 CASE 관련 SQL 중 오류가 발생하는 문장은 무엇인가? (쉼표 누락 가능성을 제거한 보기)",
      "c": [
        "SELECT 담당자명,\nCASE 담당자직위 WHEN '대표 이사' THEN 'CEO' ELSE '직원' END\nFROM 고객;",
        "SELECT 담당자명,\nCASE WHEN 담당자직위 = '대표 이사' THEN 'CEO' ELSE '직원' END\nFROM 고객;",
        "SELECT 담당자명,\nCASE WHEN 마일리지 >= 100000 THEN 'VIP' ELSE 'GENERAL' END\nFROM 고객;",
        "SELECT 담당자명,\nCASE 마일리지 WHEN >= 100000 THEN 'VIP' ELSE 'GENERAL' END\nFROM 고객;"
      ],
      "a": 3,
      "ex": [
        "값 비교형 CASE의 올바른 구조입니다.",
        "조건형 CASE WHEN의 올바른 구조입니다.",
        "범위 비교는 CASE WHEN 조건 THEN 형식으로 써야 합니다. PDF ③에는 담당자명 뒤 쉼표가 빠져 있어 여기서는 중복 오류를 방지하도록 보완했습니다.",
        "값 비교형 CASE 마일리지 WHEN 뒤에는 >= 100000 같은 비교식을 바로 쓸 수 없습니다. 원문 정답 ④입니다."
      ]
    },
    {
      "id": 21,
      "type": "mc",
      "q": "3장 실습 01  [고객] 담당자명에 ‘정’이 포함된 고객을 조회하는 SQL은?",
      "c": [
        "SELECT * FROM 고객 WHERE INSTR(담당자명, '정') > 0;",
        "SELECT * FROM 고객 WHERE INSTR(담당자명, '정') > 1;",
        "SELECT * FROM 고객 WHERE INSTR(담당자명, '정') = 0;",
        "SELECT * FROM 고객 WHERE 담당자명 = '정';"
      ],
      "a": 0,
      "ex": [
        "INSTR은 문자열 첫 글자에서 발견하면 1을 반환하므로 포함 여부는 > 0으로 검사해야 합니다. PDF 답안은 > 1로 되어 있어 첫 글자가 ‘정’인 경우를 누락합니다.",
        "PDF에 제시된 답안이지만 첫 번째 글자가 정인 이름을 제외하므로 문제 조건을 완전히 만족하지 못합니다.",
        "INSTR = 0은 정이 포함되지 않은 이름을 찾습니다.",
        "담당자명 전체가 정확히 정인 경우만 찾습니다."
      ]
    },
    {
      "id": 22,
      "type": "mc",
      "q": "3장 실습 02  [주문] 2020년 2사분기의 주문내역을 조회하는 SQL은?",
      "c": [
        "SELECT * FROM 주문\nWHERE YEAR(주문일) = 2020 AND QUARTER(주문일) = 2;",
        "SELECT * FROM 주문\nWHERE YEAR(주문일) = 2020 OR QUARTER(주문일) = 2;",
        "SELECT * FROM 주문\nWHERE YEAR(주문일) = 2020 AND MONTH(주문일) = 2;",
        "SELECT * FROM 주문\nWHERE YEAR(주문일) = 2021 AND QUARTER(주문일) = 2;"
      ],
      "a": 0,
      "ex": [
        "YEAR로 연도 2020, QUARTER로 2사분기(4~6월)를 함께 제한합니다.",
        "OR는 2020년 전체 또는 다른 연도 2사분기도 포함할 수 있습니다.",
        "MONTH=2는 2월이며 2사분기가 아닙니다.",
        "연도가 2021년으로 달라집니다."
      ]
    },
    {
      "id": 23,
      "type": "mc",
      "q": "3장 실습 03  [제품] 제품번호, 제품명, 재고와 재고구분을 조회한다. 재고 100개 이상은 ‘과다재고’, 10개 이상은 ‘적정’, 그 미만은 ‘재고부족’으로 표시하는 SQL은?",
      "c": [
        "SELECT 제품번호, 제품명, 재고,\nCASE WHEN 재고 >= 100 THEN '과다재고'\n     WHEN 재고 >= 10 THEN '적정'\n     ELSE '재고부족' END 재고구분\nFROM 제품;",
        "SELECT 제품번호, 제품명, 재고,\nCASE WHEN 재고 >= 10 THEN '적정'\n     WHEN 재고 >= 100 THEN '과다재고'\n     ELSE '재고부족' END 재고구분\nFROM 제품;",
        "SELECT 제품번호, 제품명, 재고,\nCASE WHEN 재고 > 100 THEN '과다재고'\n     WHEN 재고 > 10 THEN '적정'\n     ELSE '재고부족' END 재고구분\nFROM 제품;",
        "SELECT 제품번호, 제품명, 재고,\nCASE WHEN 재고 >= 100 THEN '과다재고'\n     WHEN 재고 >= 10 THEN '재고부족'\n     ELSE '적정' END 재고구분\nFROM 제품;"
      ],
      "a": 0,
      "ex": [
        "큰 임계값 100을 먼저 평가하고, 10 이상, 그 외 순으로 구분합니다. PDF와 같은 SQL입니다.",
        "10 이상을 먼저 판단하면 100 이상도 적정으로 분류되어 틀립니다.",
        "재고가 정확히 100개 또는 10개인 경계값을 누락합니다.",
        "적정과 재고부족 결과 문자열이 뒤바뀌었습니다."
      ]
    },
    {
      "id": 24,
      "type": "mc",
      "q": "3장 실습 04  [사원] 입사한 지 40개월이 지난 사원의 이름, 부서번호, 직위, 입사일, 입사일수, 입사개월수를 조회하는 SQL은?",
      "c": [
        "SELECT 이름, 부서번호, 직위, 입사일,\nDATEDIFF(CURDATE(), 입사일) '입사일수',\nTIMESTAMPDIFF(MONTH, 입사일, CURDATE()) '입사개월수'\nFROM 사원\nWHERE TIMESTAMPDIFF(MONTH, 입사일, CURDATE()) > 40;",
        "SELECT 이름, 부서번호, 직위, 입사일,\nDATEDIFF(CURDATE(), 입사일) '입사일수',\nTIMESTAMPDIFF(MONTH, 입사일, CURDATE()) '입사개월수'\nFROM 사원\nWHERE TIMESTAMPDIFF(MONTH, 입사일, CURDATE()) < 40;",
        "SELECT 이름, 부서번호, 직위, 입사일,\nDATEDIFF(입사일, CURDATE()) '입사일수',\nTIMESTAMPDIFF(MONTH, 입사일, CURDATE()) '입사개월수'\nFROM 사원\nWHERE TIMESTAMPDIFF(MONTH, 입사일, CURDATE()) > 40;",
        "SELECT 이름, 부서번호, 직위, 입사일,\nDATEDIFF(CURDATE(), 입사일) '입사일수',\nTIMESTAMPDIFF(MONTH, 입사일, CURDATE()) '입사개월수'\nFROM 사원\nWHERE TIMESTAMPDIFF(MONTH, 입사일, CURDATE()) = 40;"
      ],
      "a": 0,
      "ex": [
        "DATEDIFF는 입사 후 일수, TIMESTAMPDIFF(MONTH, ...)는 개월 수를 구하며 >40으로 필터링합니다. PDF 답안과 같습니다.",
        "40개월 미만인 사원을 찾습니다.",
        "DATEDIFF 인수를 거꾸로 넣어 입사일수가 음수로 나올 수 있습니다.",
        "40개월을 정확히 채운 경우만 찾고 초과 조건과 다릅니다."
      ]
    },
    {
      "id": 25,
      "type": "mc",
      "q": "4장 01  다음 중 집계 함수가 아닌 것은 무엇인가?",
      "c": [
        "SUM()",
        "AVG()",
        "MIN()",
        "IF()"
      ],
      "a": 3,
      "ex": [
        "SUM은 그룹에 속한 수치 합계를 구하는 집계 함수입니다.",
        "AVG는 평균값을 구하는 집계 함수입니다.",
        "MIN은 가장 작은 값을 구하는 집계 함수입니다.",
        "IF는 조건에 따라 값을 반환하는 제어 함수이지 집계 함수가 아닙니다."
      ]
    },
    {
      "id": 26,
      "type": "mc",
      "q": "4장 02  다음 SQL 문에서 (A), (B), (C)에 들어갈 키워드가 순서대로 올바른 것은?\nSELECT 담당자직위, COUNT(*) 고객수\nFROM 고객\n(A) 도시 = '과천시'\n(B) 담당자직위\n(C) COUNT(*) >= 5;",
      "c": [
        "(A) WHERE  (B) GROUP BY  (C) HAVING",
        "(A) HAVING  (B) GROUP BY  (C) WHERE",
        "(A) WHERE  (B) ORDER BY  (C) HAVING",
        "(A) HAVING  (B) ORDER BY  (C) WHERE"
      ],
      "a": 0,
      "ex": [
        "WHERE로 개별 행을 먼저 필터링하고, GROUP BY로 그룹화한 뒤, HAVING으로 그룹 집계 결과를 필터링합니다.",
        "HAVING은 일반 WHERE의 위치를 대신할 수 없으며 그룹화 뒤에 사용합니다.",
        "담당자직위별 집계를 위해 ORDER BY가 아니라 GROUP BY가 필요합니다.",
        "HAVING·ORDER BY·WHERE의 위치가 모두 문맥에 맞지 않습니다."
      ]
    },
    {
      "id": 27,
      "type": "mc",
      "q": "4장 03  다음 중 집계 쿼리로서 문법상 오류가 발생하지 않는 것은? (중복 정답을 방지하도록 교재의 ②를 수정)",
      "c": [
        "SELECT 도시, COUNT(*)\nFROM 고객;",
        "SELECT 도시, COUNT(*) 고객수\nFROM 고객 GROUP BY 도시\nWHERE 고객수 > 2;",
        "SELECT 도시, COUNT(*)\nFROM 고객 GROUP BY 도시\nWHERE COUNT(*) > 2;",
        "SELECT COUNT(*) FROM 고객\nGROUP BY 도시;"
      ],
      "a": 3,
      "ex": [
        "집계되지 않은 도시와 COUNT(*)를 그룹 없이 함께 사용합니다. ONLY_FULL_GROUP_BY 설정 등에 따라 오류가 발생합니다.",
        "WHERE는 GROUP BY보다 앞에 위치해야 하며 집계 별칭 필터링은 HAVING을 사용해야 합니다. PDF 원문 ②는 HAVING 고객수 > 2로 쓰여 실제 MySQL에서는 정상 실행될 수 있어 이 보기에서는 WHERE로 수정했습니다.",
        "WHERE를 GROUP BY 뒤에 둘 수 없고 COUNT(*) 조건에는 HAVING이 필요합니다.",
        "도시로 그룹을 나누고 각 그룹의 개수를 반환하는 올바른 쿼리입니다. PDF 정답 ④입니다."
      ]
    },
    {
      "id": 28,
      "type": "mc",
      "q": "4장 04  다음 SQL 문장의 결과로 확인할 수 없는 것은 무엇인가?\nSELECT 담당자직위, 도시, COUNT(*) AS 고객수\nFROM 고객\nGROUP BY 담당자직위, 도시\nWITH ROLLUP;",
      "c": [
        "담당자직위, 도시별 고객수",
        "담당자직위별 고객수",
        "도시별 고객수",
        "전체 고객수"
      ],
      "a": 2,
      "ex": [
        "담당자직위와 도시를 모두 기준으로 그룹핑한 상세 집계가 나옵니다.",
        "ROLLUP으로 첫 번째 그룹 키인 담당자직위별 소계가 나옵니다.",
        "ROLLUP(담당자직위, 도시)는 도시만을 기준으로 한 소계를 별도 생성하지 않습니다.",
        "ROLLUP은 전체 합계 행도 생성합니다."
      ]
    },
    {
      "id": 29,
      "type": "mc",
      "q": "4장 05  다음 설명의 빈칸 (A), (B)에 들어갈 함수의 순서는?\n(A)은 각 컬럼의 값을 결합하지만, (B)는 각 행에 있는 값을 결합하는 데 사용됩니다.",
      "c": [
        "(A) CONCAT()       (B) GROUP_CONCAT()",
        "(A) CONCAT()       (B) CONCAT_WS()",
        "(A) CONCAT_WS()    (B) GROUP_CONCAT()",
        "(A) CONCAT_WS()    (B) CONCAT()"
      ],
      "a": 0,
      "ex": [
        "CONCAT은 한 행 내 여러 컬럼/문자열을 결합하고 GROUP_CONCAT은 여러 행의 문자열 값을 집계해 결합합니다. PDF 정답 ①입니다.",
        "CONCAT_WS도 한 행의 문자열을 구분자로 연결하는 함수이며 여러 행을 합치는 집계 함수가 아닙니다.",
        "CONCAT_WS도 구분자를 가진 컬럼 결합 함수이지만 PDF에서 (A)로 지정한 함수는 CONCAT입니다.",
        "CONCAT은 행 여러 개를 집계하는 함수가 아니므로 (B) 자리에 맞지 않습니다."
      ]
    },
    {
      "id": 30,
      "type": "mc",
      "q": "4장 실습 01  [주문세부] 제품번호별로 주문수량합과 주문금액합(주문수량 × 단가)을 조회하는 SQL은?",
      "c": [
        "SELECT 제품번호, SUM(주문수량) 주문수량합, SUM(주문수량 * 단가) 주문금액합\nFROM 주문세부 GROUP BY 제품번호;",
        "SELECT 제품번호, COUNT(주문수량) 주문수량합, SUM(주문수량 * 단가) 주문금액합\nFROM 주문세부 GROUP BY 제품번호;",
        "SELECT 제품번호, SUM(주문수량) 주문수량합, SUM(단가) 주문금액합\nFROM 주문세부 GROUP BY 제품번호;",
        "SELECT 제품번호, SUM(주문수량) 주문수량합, SUM(주문수량 * 단가) 주문금액합\nFROM 주문세부 GROUP BY 주문번호;"
      ],
      "a": 0,
      "ex": [
        "주문수량의 합계와 주문수량×단가의 합계를 제품번호별로 그룹화합니다. PDF 답안과 같습니다.",
        "COUNT는 합계가 아니라 행 수를 세므로 주문수량합을 구하지 못합니다.",
        "주문금액을 구하려면 수량과 단가를 곱해야 합니다.",
        "주문번호별 그룹이 되어 제품번호별 합계가 아닙니다."
      ]
    },
    {
      "id": 31,
      "type": "mc",
      "q": "4장 실습 02  [주문세부] 주문번호별로 주문된 제품번호 목록과 주문금액합을 보이는 SQL은?",
      "c": [
        "SELECT 주문번호, GROUP_CONCAT(제품번호) 제품번호목록, SUM(주문수량 * 단가) 주문금액합\nFROM 주문세부 GROUP BY 주문번호;",
        "SELECT 주문번호, CONCAT(제품번호) 제품번호목록, SUM(주문수량 * 단가) 주문금액합\nFROM 주문세부 GROUP BY 주문번호;",
        "SELECT 주문번호, GROUP_CONCAT(제품번호) 제품번호목록, COUNT(주문수량 * 단가) 주문금액합\nFROM 주문세부 GROUP BY 주문번호;",
        "SELECT 주문번호, GROUP_CONCAT(제품번호) 제품번호목록, SUM(주문수량 * 단가) 주문금액합\nFROM 주문세부 GROUP BY 제품번호;"
      ],
      "a": 0,
      "ex": [
        "GROUP_CONCAT으로 같은 주문의 제품번호들을 하나로 연결하고 SUM으로 금액을 합칩니다.",
        "CONCAT은 여러 행을 묶는 집계 함수가 아니므로 제품번호 목록을 만들 수 없습니다.",
        "COUNT는 주문금액합이 아니라 해당 행 개수를 반환합니다.",
        "주문번호가 아니라 제품번호로 그룹화해 요구 사항에 맞지 않습니다."
      ]
    },
    {
      "id": 32,
      "type": "mc",
      "q": "4장 실습 03  [주문] 2021년의 주문 내역에서 고객번호별 주문건수를 구하고, 주문건수가 많은 상위 3명의 고객만 조회하는 SQL은?",
      "c": [
        "SELECT 고객번호, COUNT(*) 주문건수 FROM 주문\nWHERE YEAR(주문일) = 2021\nGROUP BY 고객번호 ORDER BY 2 DESC LIMIT 3;",
        "SELECT 고객번호, COUNT(*) 주문건수 FROM 주문\nWHERE YEAR(주문일) = 2021\nGROUP BY 고객번호 ORDER BY 2 ASC LIMIT 3;",
        "SELECT 고객번호, COUNT(*) 주문건수 FROM 주문\nWHERE YEAR(주문일) = 2021\nGROUP BY 주문번호 ORDER BY 2 DESC LIMIT 3;",
        "SELECT 고객번호, COUNT(*) 주문건수 FROM 주문\nWHERE YEAR(주문일) = 2021\nGROUP BY 고객번호 ORDER BY 2 DESC LIMIT 5;"
      ],
      "a": 0,
      "ex": [
        "YEAR로 2021년만 필터링 후 고객번호별 COUNT, 주문건수 내림차순, LIMIT 3을 수행합니다.",
        "ASC는 주문건수가 적은 고객 3명을 선정합니다.",
        "주문번호별 그룹은 고객별 주문건수를 나타내지 못합니다.",
        "LIMIT 5는 상위 5명을 반환합니다."
      ]
    },
    {
      "id": 33,
      "type": "mc",
      "q": "4장 실습 04  [사원] 직위별로 사원수와 사원이름목록을 조회하는 SQL은?",
      "c": [
        "SELECT 직위, COUNT(*) 사원수, GROUP_CONCAT(이름) 사원이름목록\nFROM 사원 GROUP BY 직위;",
        "SELECT 직위, SUM(*) 사원수, GROUP_CONCAT(이름) 사원이름목록\nFROM 사원 GROUP BY 직위;",
        "SELECT 직위, COUNT(*) 사원수, CONCAT(이름) 사원이름목록\nFROM 사원 GROUP BY 직위;",
        "SELECT 직위, COUNT(*) 사원수, GROUP_CONCAT(이름) 사원이름목록\nFROM 사원 GROUP BY 이름;"
      ],
      "a": 0,
      "ex": [
        "COUNT(*)는 직위별 인원, GROUP_CONCAT(이름)은 직위별 이름 목록을 만듭니다.",
        "SUM(*)은 올바른 집계 함수 사용 방식이 아닙니다.",
        "CONCAT으로는 여러 행의 이름을 그룹별로 모으기 어렵습니다.",
        "이름별 그룹화여서 직위별 요약이 아닙니다."
      ]
    },
    {
      "id": 34,
      "type": "mc",
      "q": "5장 01  ANSI SQL 방식으로 조인을 표현할 때 조인 조건은 어느 절에 기술해야 하는가?",
      "c": [
        "SELECT",
        "ON",
        "FROM",
        "WHERE"
      ],
      "a": 1,
      "ex": [
        "SELECT는 결과에 출력할 열을 지정합니다.",
        "명시적 JOIN에서는 ON 절로 테이블 간 조인 조건을 지정합니다.",
        "FROM에는 참조할 테이블 및 JOIN 구문을 작성합니다.",
        "WHERE는 조인 후 추가 행 필터링에 주로 사용합니다."
      ]
    },
    {
      "id": 35,
      "type": "mc",
      "q": "5장 02  테이블 A에 레코드 10개, 테이블 B에 레코드 5개가 있을 때 크로스 조인하면 반환되는 행은 몇 개인가?",
      "c": [
        "15",
        "50",
        "5",
        "2"
      ],
      "a": 1,
      "ex": [
        "크로스 조인에서는 행 개수를 더하지 않고 곱합니다.",
        "10 × 5 = 50개로, 양쪽 모든 행의 조합을 반환합니다.",
        "B의 행 개수만 반환하는 조인이 아닙니다.",
        "단순히 레코드 수를 나누는 연산이 아닙니다."
      ]
    },
    {
      "id": 36,
      "type": "mc",
      "q": "5장 03  동일한 테이블 내부에서 한 컬럼이 다른 컬럼을 참조하는 경우에 사용하는 조인은 무엇인가?",
      "c": [
        "이퀴 조인",
        "비이퀴 조인",
        "셀프 조인",
        "외부 조인"
      ],
      "a": 2,
      "ex": [
        "이퀴 조인은 두 값의 동등(=) 비교 방식에 따른 분류입니다.",
        "비이퀴 조인은 부등호·범위 등의 비교 조건을 사용하는 조인입니다.",
        "셀프 조인은 같은 테이블을 서로 다른 별칭으로 두 번 참조해 연결합니다.",
        "외부 조인은 연결되는 행이 없어도 한쪽 행을 보존하는 조인입니다."
      ]
    },
    {
      "id": 37,
      "type": "mc",
      "q": "5장 04  ‘이은광’ 고객이 주문한 내역을 제품명별로 묶어 주문금액합을 알아보고자 한다. [그림 5-3]의 ERD를 참고하면 조인에 몇 개의 테이블을 사용해야 하는가?",
      "c": [
        "2",
        "3",
        "4",
        "5"
      ],
      "a": 2,
      "ex": [
        "고객과 주문만 연결하면 주문 세부 제품 정보와 제품명을 얻을 수 없습니다.",
        "주문세부까지 연결해도 제품명 조회에는 제품 테이블이 필요합니다.",
        "고객 → 주문 → 주문세부 → 제품, 총 4개 테이블이 필요합니다. PDF 정답 ③입니다.",
        "고객·주문·주문세부·제품의 4개 테이블이면 됩니다."
      ]
    },
    {
      "id": 38,
      "type": "mc",
      "q": "5장 05  다음 MySQL JOIN 문장 중 오류가 발생하는 것은 무엇인가?",
      "c": [
        "SELECT * FROM 사원\nLEFT OUTER JOIN 부서 ON 사원.부서번호 = 부서.부서번호;",
        "SELECT * FROM 사원\nRIGHT OUTER JOIN 부서 ON 사원.부서번호 = 부서.부서번호;",
        "SELECT * FROM 사원\nFULL OUTER JOIN 부서 ON 사원.부서번호 = 부서.부서번호;",
        "SELECT * FROM 사원\nRIGHT JOIN 부서 ON 사원.부서번호 = 부서.부서번호;"
      ],
      "a": 2,
      "ex": [
        "MySQL에서 LEFT OUTER JOIN은 지원됩니다.",
        "MySQL에서 RIGHT OUTER JOIN은 지원됩니다.",
        "MySQL에서는 FULL OUTER JOIN 구문을 직접 지원하지 않으므로 오류가 발생합니다. PDF 정답 ③입니다.",
        "RIGHT JOIN은 RIGHT OUTER JOIN의 축약 형태로 사용할 수 있습니다."
      ]
    },
    {
      "id": 39,
      "type": "mc",
      "q": "5장 실습 01  [고객·마일리지등급] 마일리지 등급명별로 고객수를 조회하는 SQL은?",
      "c": [
        "SELECT 등급명, COUNT(*) 고객수\nFROM 고객 INNER JOIN 마일리지등급\nON 마일리지 BETWEEN 하한마일리지 AND 상한마일리지\nGROUP BY 등급명;",
        "SELECT 등급명, COUNT(*) 고객수\nFROM 고객 INNER JOIN 마일리지등급\nON 마일리지 = 하한마일리지\nGROUP BY 등급명;",
        "SELECT 등급명, COUNT(*) 고객수\nFROM 고객 INNER JOIN 마일리지등급\nON 마일리지 BETWEEN 하한마일리지 AND 상한마일리지\nGROUP BY 고객번호;",
        "SELECT 등급명, COUNT(*) 고객수\nFROM 고객 INNER JOIN 마일리지등급\nON 마일리지 BETWEEN 하한마일리지 OR 상한마일리지\nGROUP BY 등급명;"
      ],
      "a": 0,
      "ex": [
        "고객 마일리지가 각 등급의 하한~상한 사이인지로 조인하고 등급명별로 인원을 집계합니다. PDF는 INNER JOIN과 쉼표 조인을 모두 예시로 제시합니다.",
        "등급 하한과 정확히 일치하는 고객만 셉니다.",
        "등급별이 아니라 고객번호별 그룹이 됩니다.",
        "BETWEEN의 두 경계는 AND로 연결해야 합니다."
      ]
    },
    {
      "id": 40,
      "type": "mc",
      "q": "5장 실습 02  [고객·주문] 주문번호 'H0249'를 주문한 고객의 모든 정보를 조회하는 SQL은?",
      "c": [
        "SELECT 고객.* FROM 고객 INNER JOIN 주문\nON 고객.고객번호 = 주문.고객번호\nWHERE 주문번호 = 'H0249';",
        "SELECT 주문.* FROM 고객 INNER JOIN 주문\nON 고객.고객번호 = 주문.고객번호\nWHERE 주문번호 = 'H0249';",
        "SELECT 고객.* FROM 고객 INNER JOIN 주문\nON 고객.고객번호 = 주문.주문번호\nWHERE 주문번호 = 'H0249';",
        "SELECT 고객.* FROM 고객 INNER JOIN 주문\nON 고객.고객번호 = 주문.고객번호\nWHERE 고객.고객번호 = 'H0249';"
      ],
      "a": 0,
      "ex": [
        "고객번호로 두 테이블을 연결하고 주문번호 H0249로 제한한 뒤 고객.*로 고객 정보만 출력합니다.",
        "주문.*는 고객 정보가 아니라 주문 정보 전체를 출력합니다.",
        "고객번호를 주문번호와 연결하여 조인 키가 잘못되었습니다.",
        "H0249는 주문번호이며 고객번호에 대입하면 안 됩니다."
      ]
    },
    {
      "id": 41,
      "type": "mc",
      "q": "5장 실습 03  [고객·주문] 2020년 4월 9일에 주문한 고객의 모든 정보를 조회하는 SQL은?",
      "c": [
        "SELECT 고객.* FROM 고객 INNER JOIN 주문\nON 고객.고객번호 = 주문.고객번호\nWHERE 주문일 = '2020-04-09';",
        "SELECT 주문.* FROM 고객 INNER JOIN 주문\nON 고객.고객번호 = 주문.고객번호\nWHERE 주문일 = '2020-04-09';",
        "SELECT 고객.* FROM 고객 INNER JOIN 주문\nON 고객.고객번호 = 주문.고객번호\nWHERE 주문일 = '2021-04-09';",
        "SELECT 고객.* FROM 고객 INNER JOIN 주문\nON 고객.고객번호 = 주문.고객번호\nWHERE 주문일 = '2020-09-04';"
      ],
      "a": 0,
      "ex": [
        "두 테이블의 고객번호로 조인한 다음 주문일을 정확히 2020-04-09로 제한합니다.",
        "주문 정보만 출력하므로 고객의 모든 정보를 보여주지 않습니다.",
        "요청한 연도가 2020년인데 2021년을 사용했습니다.",
        "4월 9일이 아닌 9월 4일을 검색합니다."
      ]
    },
    {
      "id": 42,
      "type": "mc",
      "q": "5장 실습 04  [고객·주문·주문세부] 도시별 주문금액합을 구한 후 주문금액합이 높은 상위 5개 도시만 조회하는 SQL은?",
      "c": [
        "SELECT 도시, SUM(주문수량 * 단가) 주문금액합\nFROM 고객 INNER JOIN 주문 ON 고객.고객번호 = 주문.고객번호\nINNER JOIN 주문세부 ON 주문.주문번호 = 주문세부.주문번호\nGROUP BY 도시 ORDER BY 2 DESC LIMIT 5;",
        "SELECT 도시, SUM(주문수량 * 단가) 주문금액합\nFROM 고객 INNER JOIN 주문 ON 고객.고객번호 = 주문.고객번호\nINNER JOIN 주문세부 ON 주문.주문번호 = 주문세부.주문번호\nGROUP BY 도시 ORDER BY 2 ASC LIMIT 5;",
        "SELECT 도시, SUM(주문수량 * 단가) 주문금액합\nFROM 고객 INNER JOIN 주문 ON 고객.고객번호 = 주문.고객번호\nINNER JOIN 주문세부 ON 주문.주문번호 = 주문세부.주문번호\nGROUP BY 도시 ORDER BY 2 DESC LIMIT 10;",
        "SELECT 도시, SUM(주문수량 * 단가) 주문금액합\nFROM 고객 INNER JOIN 주문 ON 고객.고객번호 = 주문.고객번호\nINNER JOIN 주문세부 ON 주문.주문번호 = 주문세부.주문번호\nGROUP BY 고객번호 ORDER BY 2 DESC LIMIT 5;"
      ],
      "a": 0,
      "ex": [
        "고객·주문·주문세부 3개 테이블을 연결하고 도시별 금액 합계를 내림차순으로 정렬해 상위 5개를 반환합니다. PDF는 INNER JOIN과 쉼표 조인 방식 두 가지를 제시합니다.",
        "ASC는 주문금액합이 작은 도시부터 조회합니다.",
        "LIMIT 10은 상위 10개 도시를 반환합니다.",
        "도시별이 아닌 고객별로 GROUP BY하기 때문에 요구사항과 다릅니다."
      ]
    }
  ],
  "JAVA": [
    {
      "id": "JAVA-W14-01",
      "type": "mc",
      "q": "Q01. 필드를 숨기고 유효한 입력만 정해진 메서드로 바꾸도록 설계했다. 이 객체지향 특징은?",
      "c": [
        "상속",
        "캡슐화",
        "다형성",
        "추상화"
      ],
      "a": 1,
      "ex": [
        "상속은 기존 클래스의 기능을 물려받아 확장하는 특징입니다.",
        "내부 데이터를 보호하고 정해진 접근 경로를 제공하는 설계입니다.",
        "다형성은 같은 호출이 객체에 따라 다르게 동작하는 특징입니다.",
        "추상화는 공통 특징을 뽑아 상위 개념을 정의하는 방식입니다."
      ],
      "source": "java1.pdf 2쪽 / java2.pdf 7, 8쪽",
      "sourceLocations": [
        {
          "file": "java1.pdf",
          "pages": [
            2
          ]
        },
        {
          "file": "java2.pdf",
          "pages": [
            7,
            8
          ]
        }
      ]
    },
    {
      "id": "JAVA-W14-02",
      "type": "mc",
      "q": "Q02. 여러 도형의 공통 동작을 상위 개념에 정의하고 도형마다 구체적인 구현을 맡기는 설계는 무엇을 보여 주는가?",
      "c": [
        "가비지 컬렉션",
        "메서드 오버로딩",
        "접근 제한",
        "추상화"
      ],
      "a": 3,
      "ex": [
        "사용하지 않는 객체의 메모리를 관리하는 기능입니다.",
        "같은 이름의 메서드를 서로 다른 매개변수 목록으로 선언하는 기능입니다.",
        "접근 제한은 클래스나 멤버의 접근 가능 범위를 정합니다.",
        "공통 특징을 상위 개념으로 추출하고 상세 구현을 각 하위 클래스에 맡기는 예입니다."
      ],
      "source": "java1.pdf 5쪽",
      "sourceLocations": [
        {
          "file": "java1.pdf",
          "pages": [
            5
          ]
        }
      ]
    },
    {
      "id": "JAVA-W14-03",
      "type": "mc",
      "q": "Q03. 클래스 Donut에 int price와 void sell()이 있고 d가 Donut 객체를 참조한다. 요소의 구분과 호출로 알맞은 것은?",
      "c": [
        "price는 상태를 저장하는 필드이며, d.sell()로 동작을 호출한다.",
        "price는 메서드이며 d.price()로 호출한다.",
        "sell()은 객체마다 저장되는 정수 필드이다.",
        "d는 Donut 클래스의 정의이므로 객체 참조에 사용할 수 없다."
      ],
      "a": 0,
      "ex": [
        "필드는 상태, 메서드는 동작을 나타내며 참조 변수에 점 연산자를 사용합니다.",
        "int price는 필드 선언이므로 괄호로 호출하지 않습니다.",
        "void sell()은 값을 반환하지 않는 메서드 선언입니다.",
        "d는 클래스 정의가 아니라 객체를 가리키는 참조 변수입니다."
      ],
      "source": "java1.pdf 6, 7, 8쪽",
      "sourceLocations": [
        {
          "file": "java1.pdf",
          "pages": [
            6,
            7,
            8
          ]
        }
      ]
    },
    {
      "id": "JAVA-W14-04",
      "type": "mc",
      "q": "Q04. 강의에서 가비지 컬렉션이라고 부른 기능은?",
      "c": [
        "사용 중인 모든 객체를 메서드 호출 직후 제거한다.",
        "참조 변수에 null을 대입하는 순간 대상 객체를 반드시 즉시 제거한다.",
        "더 이상 도달할 수 없는 객체의 메모리를 자동으로 정리한다.",
        "프로그래머가 모든 객체를 delete로 직접 해제한다."
      ],
      "a": 2,
      "ex": [
        "아직 참조하여 사용할 수 있는 객체는 회수 대상이 아닙니다.",
        "다른 참조가 남을 수 있고 회수 시점도 즉시로 정해지지 않습니다.",
        "객체가 도달 불가능해지면 가비지 컬렉션의 회수 대상이 될 수 있습니다.",
        "강의의 가비지 컬렉션은 JVM의 자동 메모리 관리입니다."
      ],
      "source": "java1.pdf 8쪽",
      "sourceLocations": [
        {
          "file": "java1.pdf",
          "pages": [
            8
          ]
        }
      ]
    },
    {
      "id": "JAVA-W14-05",
      "type": "mc",
      "q": "Q05. Donut 객체를 만들 때 초깃값을 설정할 생성자 선언으로 올바른 것은?",
      "c": [
        "void Donut(int price) { this.price = price; }",
        "int Donut(int price) { return price; }",
        "void init(int price) { this.price = price; }",
        "Donut(int price) { this.price = price; }"
      ],
      "a": 3,
      "ex": [
        "void가 붙으면 이름이 Donut인 메서드입니다.",
        "int 반환형을 가진 메서드 선언입니다.",
        "일반 메서드이므로 new Donut(...) 때 생성자로 호출되지 않습니다.",
        "클래스 이름과 같고 반환형이 없으며 필드를 초기화합니다."
      ],
      "source": "java1.pdf 10, 11, 15쪽",
      "sourceLocations": [
        {
          "file": "java1.pdf",
          "pages": [
            10,
            11,
            15
          ]
        }
      ]
    },
    {
      "id": "JAVA-W14-06",
      "type": "mc",
      "q": "Q06. 생성자 Donut(int price)에서 필드와 같은 이름의 매개변수 price를 받아 필드에 넣는 코드는?",
      "c": [
        "price = price;",
        "this.price = price;",
        "price = this.price;",
        "this.price = this.price;"
      ],
      "a": 1,
      "ex": [
        "두 이름이 모두 매개변수를 뜻하므로 필드는 바뀌지 않습니다.",
        "this.price는 현재 객체의 필드이고 오른쪽 price는 매개변수입니다.",
        "필드의 기존 값을 매개변수에 복사하는 방향입니다.",
        "필드에 현재 필드 값을 다시 대입하므로 전달값이 반영되지 않습니다."
      ],
      "source": "java1.pdf 12, 13, 15쪽",
      "sourceLocations": [
        {
          "file": "java1.pdf",
          "pages": [
            12,
            13,
            15
          ]
        }
      ]
    },
    {
      "id": "JAVA-W14-07",
      "type": "mc",
      "q": "Q07. 강의의 Donut 예제에서 show(int price)는 이름과 가격을, show(int price, String taste)는 이름·가격·맛을 출력한다. d1.show(1500)을 호출하면?",
      "c": [
        "가격 인수 하나를 받는 show(int price)가 호출된다.",
        "맛이 기본값으로 붙어 show(int price, String taste)가 호출된다.",
        "인수가 없는 show()가 호출된다.",
        "반환형이 같아서 어떤 오버로드도 고를 수 없다."
      ],
      "a": 0,
      "ex": [
        "호출 시 제공한 인수의 수와 타입에 해당하는 오버로드가 선택됩니다.",
        "맛에 해당하는 두 번째 인수가 이 호출에 없습니다.",
        "이 호출에는 int 인수가 하나 있습니다.",
        "예제는 매개변수 목록이 서로 다르므로 호출 대상을 가릴 수 있습니다."
      ],
      "source": "java1.pdf 14, 15, 16쪽",
      "sourceLocations": [
        {
          "file": "java1.pdf",
          "pages": [
            14,
            15,
            16
          ]
        }
      ]
    },
    {
      "id": "JAVA-W14-08",
      "type": "mc",
      "q": "Q08. 클래스에 void show(int price)가 있다. 같은 클래스에 함께 선언할 수 있는 오버로드는?",
      "c": [
        "int show(int price)",
        "void show(int amount)",
        "void show(int price, String taste)",
        "public void show(int price)"
      ],
      "a": 2,
      "ex": [
        "반환형만 바꿔서는 오버로딩할 수 없습니다.",
        "매개변수 이름만 바꿔도 시그니처는 같습니다.",
        "매개변수의 개수와 목록이 다르므로 메서드 시그니처가 구분됩니다.",
        "접근 제한자만 바꿔도 시그니처는 같습니다."
      ],
      "source": "java1.pdf 14, 15, 16쪽",
      "sourceLocations": [
        {
          "file": "java1.pdf",
          "pages": [
            14,
            15,
            16
          ]
        }
      ]
    },
    {
      "id": "JAVA-W14-09",
      "type": "mc",
      "q": "Q09. 다음은 강의의 기본형 전달 예제를 줄인 코드다. 두 출력의 순서는?\nstatic void increase(int value) {\n    value += 10;\n    System.out.print(value + \" \");\n}\n// main 안\nint price = 5;\nincrease(price);\nSystem.out.print(price);",
      "c": [
        "15 15",
        "15 5",
        "5 5",
        "5 15"
      ],
      "a": 1,
      "ex": [
        "기본형 int는 값의 복사본을 전달하므로 price까지 바뀌지 않습니다.",
        "value에 복사된 5만 15로 바뀌고 호출한 쪽의 price는 5입니다.",
        "메서드 내부의 value에는 10을 더한 뒤 출력합니다.",
        "메서드에서 15를 먼저 출력하며 호출자 변수는 갱신하지 않습니다."
      ],
      "source": "java1.pdf 17, 18쪽",
      "sourceLocations": [
        {
          "file": "java1.pdf",
          "pages": [
            17,
            18
          ]
        }
      ],
      "codeQuestion": true
    },
    {
      "id": "JAVA-W14-10",
      "type": "mc",
      "q": "Q10. 아래 호출 뒤 원래 객체 box의 value는 얼마인가? Box에는 int value 필드가 있다.\nstatic void change(Box b) {\n    b.value = 9;\n    b = new Box();\n    b.value = 2;\n}\n// main 안\nBox box = new Box();\nbox.value = 1;\nchange(box);",
      "c": [
        "2",
        "1",
        "0",
        "9"
      ],
      "a": 3,
      "ex": [
        "마지막 대입은 새로 만든 Box의 필드에 적용됩니다.",
        "참조값을 복사해도 처음에는 양쪽이 같은 객체를 가리키므로 그 객체의 필드 변경이 보입니다.",
        "원본 객체의 필드에 기본값을 다시 대입한 문장은 없습니다.",
        "같은 객체를 가리킬 때의 필드 수정은 보입니다. 매개변수 b를 다른 객체로 바꾼 뒤의 수정은 새 객체에만 적용됩니다."
      ],
      "source": "java1.pdf 17, 19쪽",
      "sourceLocations": [
        {
          "file": "java1.pdf",
          "pages": [
            17,
            19
          ]
        }
      ],
      "codeQuestion": true
    },
    {
      "id": "JAVA-W14-11",
      "type": "mc",
      "q": "Q11. 메서드의 반환형이 Donut일 때, 메서드가 만든 Donut을 호출한 코드에서 이어서 사용하려면 무엇을 반환하는가?",
      "c": [
        "Donut 클래스의 소스 파일명",
        "Donut 객체를 가리키는 참조값",
        "Donut 객체의 모든 필드를 복사한 새 객체가 항상 자동 생성된다.",
        "메서드가 끝났고 반환값이 없음을 뜻하는 void"
      ],
      "a": 1,
      "ex": [
        "파일명은 Donut을 가리키는 참조값이 아닙니다.",
        "호출자는 반환된 참조를 변수에 받아 그 객체의 필드나 메서드에 접근할 수 있습니다.",
        "객체를 반환할 때 Java가 자동으로 깊은 복사를 하지는 않습니다.",
        "void는 반환값이 없음을 뜻하며 Donut 반환형과 다릅니다."
      ],
      "source": "java1.pdf 19쪽",
      "sourceLocations": [
        {
          "file": "java1.pdf",
          "pages": [
            19
          ]
        }
      ]
    },
    {
      "id": "JAVA-W14-12",
      "type": "mc",
      "q": "Q12. outer()가 inner()를 호출하고 inner()가 정상적으로 끝난 뒤 outer()가 끝난다. 가장 먼저 제거되는 메서드 실행 프레임은?",
      "c": [
        "inner()의 프레임",
        "outer()의 프레임",
        "두 프레임이 항상 동시에 제거된다.",
        "객체를 자동으로 관리하는 힙의 프레임"
      ],
      "a": 0,
      "ex": [
        "호출 스택은 나중에 쌓인 프레임이 먼저 빠지는 후입선출 구조입니다.",
        "outer()가 inner()보다 먼저 호출되며 inner()가 돌아올 때까지 남습니다.",
        "두 호출은 각각 반환하는 시점에 자신의 프레임이 제거됩니다.",
        "문항은 메서드의 호출 스택 프레임을 묻습니다."
      ],
      "source": "java1.pdf 20쪽",
      "sourceLocations": [
        {
          "file": "java1.pdf",
          "pages": [
            20
          ]
        }
      ]
    },
    {
      "id": "JAVA-W14-13",
      "type": "mc",
      "q": "Q13. 서로 다른 패키지 com.example.donut과 com.shop.donut에 각각 Donut 클래스가 있다. 두 클래스를 한 파일에서 사용할 때 올바른 구분 방법은?",
      "c": [
        "두 클래스가 같은 패키지에 있어도 완전한 이름은 자동으로 서로 다르다.",
        "패키지의 대문자와 소문자는 언제나 무시되므로 표기가 달라도 같은 클래스다.",
        "서로 다른 패키지의 동일한 간단 이름은 각 전체 패키지명까지 붙여 구분한다.",
        "폴더 하나에 모은 뒤 클래스 이름만 쓰면 어느 패키지인지 자동 구분된다."
      ],
      "a": 2,
      "ex": [
        "패키지명과 클래스명이 모두 같으면 완전한 이름도 같습니다.",
        "자바의 이름은 대소문자를 구분합니다.",
        "클래스의 완전한 이름에 패키지를 포함하면 같은 간단 이름을 가진 클래스를 구분할 수 있습니다.",
        "이름 충돌 상황에서는 패키지를 포함한 이름으로 대상을 명확히 지정해야 합니다."
      ],
      "source": "java2.pdf 2쪽",
      "sourceLocations": [
        {
          "file": "java2.pdf",
          "pages": [
            2
          ]
        }
      ]
    },
    {
      "id": "JAVA-W14-14",
      "type": "mc",
      "q": "Q14. 접근 가능한 public 부모 클래스의 필드 중, 같은 패키지의 다른 클래스에서 접근 가능하고 다른 패키지의 자식 클래스에서도 자기 객체의 상속 멤버로 접근할 수 있지만 다른 패키지의 비자식 클래스에서는 접근할 수 없는 것은?",
      "c": [
        "public 필드",
        "접근 제한자를 생략한 필드",
        "private 필드",
        "protected 필드"
      ],
      "a": 3,
      "ex": [
        "public은 다른 패키지의 비자식 클래스도 접근할 수 있으므로 조건보다 범위가 넓습니다.",
        "패키지 전용 접근이므로 다른 패키지의 자식 클래스에는 열리지 않습니다.",
        "같은 패키지의 별도 클래스에도 직접 접근을 허용하지 않습니다.",
        "protected는 같은 패키지에서 접근할 수 있으며 다른 패키지에서는 상속 관계에 따른 접근을 허용합니다."
      ],
      "source": "java2.pdf 3, 4, 5, 6쪽",
      "sourceLocations": [
        {
          "file": "java2.pdf",
          "pages": [
            3,
            4,
            5,
            6
          ]
        }
      ]
    },
    {
      "id": "JAVA-W14-15",
      "type": "mc",
      "q": "Q15. 같은 패키지에 있고 상속 관계가 없는 별도 최상위 클래스 B가 A의 인스턴스 필드를 읽는다. A의 public, protected, 접근 제한자 없음, private 중 B가 직접 읽을 수 있는 것은?",
      "c": [
        "public만",
        "public, protected, 제한자 없음",
        "public과 private",
        "네 경우 모두"
      ],
      "a": 1,
      "ex": [
        "같은 패키지이므로 protected와 패키지 전용 필드도 읽을 수 있습니다.",
        "세 경우 모두 같은 패키지의 다른 클래스가 접근할 수 있습니다.",
        "private은 별도 클래스가 직접 읽을 수 없습니다.",
        "private은 별도 최상위 클래스에는 열리지 않습니다."
      ],
      "source": "java2.pdf 3, 4, 5, 6쪽",
      "sourceLocations": [
        {
          "file": "java2.pdf",
          "pages": [
            3,
            4,
            5,
            6
          ]
        }
      ]
    },
    {
      "id": "JAVA-W14-16",
      "type": "mc",
      "q": "Q16. 가격을 읽을 수 있게 하되 음수 가격이 저장되지 않게 하려면 어떤 설계가 적합한가?",
      "c": [
        "price를 private으로 두고 게터와 유효성 검사를 하는 세터를 제공한다.",
        "price를 public으로 두고 검증하는 세터도 제공한다.",
        "price를 private으로 두고 세터에서 아무 값이나 대입한다.",
        "price를 읽을 수 있는 메서드 없이 검증하는 세터만 제공한다."
      ],
      "a": 0,
      "ex": [
        "직접 대입을 막고 세터의 검증을 통과한 값만 저장하게 할 수 있습니다.",
        "다른 클래스가 public 필드에 직접 대입하면 세터의 검사를 건너뛸 수 있습니다.",
        "직접 접근은 제한하지만 세터가 음수를 차단하지 않습니다.",
        "저장 검사는 가능하지만 호출자가 가격을 읽어야 한다는 조건을 충족하지 않습니다."
      ],
      "source": "java2.pdf 6, 7, 8쪽",
      "sourceLocations": [
        {
          "file": "java2.pdf",
          "pages": [
            6,
            7,
            8
          ]
        }
      ]
    },
    {
      "id": "JAVA-W14-17",
      "type": "mc",
      "q": "Q17. 강의의 Donut 예제에서 sales는 개별 필드, totalSales는 static 필드다. 두 값이 0일 때 아래 호출 뒤 lemon의 sales와 Donut.totalSales는?\nchoco.sell();\nlemon.sell();\nnut.sell();\nlemon.sell();",
      "c": [
        "2와 2",
        "4와 2",
        "2와 4",
        "1과 4"
      ],
      "a": 2,
      "ex": [
        "totalSales는 lemon만이 아니라 모든 객체의 호출을 반영합니다.",
        "개별 카운터와 전체 카운터의 집계 대상이 뒤바뀌었습니다.",
        "lemon은 두 번 판매되고 전체 공유 카운터는 네 번의 호출에서 모두 증가합니다.",
        "lemon.sell()이 두 번 호출되므로 개별 판매량도 두 번 증가합니다."
      ],
      "source": "java2.pdf 10, 11, 12, 13, 14쪽",
      "sourceLocations": [
        {
          "file": "java2.pdf",
          "pages": [
            10,
            11,
            12,
            13,
            14
          ]
        }
      ],
      "codeQuestion": true
    },
    {
      "id": "JAVA-W14-18",
      "type": "mc",
      "q": "Q18. Donut에 static 메서드와 인스턴스 메서드가 각각 있을 때 강의의 설명으로 알맞은 것은?",
      "c": [
        "static 메서드는 클래스 이름으로 호출할 수 있고 인스턴스 메서드는 객체 참조를 통해 호출한다.",
        "static 메서드는 새 객체를 생성해야만 호출할 수 있다.",
        "인스턴스 메서드는 어떤 객체인지 지정하지 않고 클래스 이름으로 직접 호출한다.",
        "static 메서드 안에서 this로 현재 Donut 객체를 항상 가리킬 수 있다."
      ],
      "a": 0,
      "ex": [
        "static 멤버는 클래스에, 인스턴스 멤버는 객체에 속합니다.",
        "클래스에 속하므로 호출을 위해 새 객체가 필요하지 않습니다.",
        "인스턴스 메서드에는 동작할 객체가 필요합니다.",
        "static 메서드에는 현재 인스턴스를 뜻하는 this가 없습니다."
      ],
      "source": "java2.pdf 11, 14쪽",
      "sourceLocations": [
        {
          "file": "java2.pdf",
          "pages": [
            11,
            14
          ]
        }
      ]
    },
    {
      "id": "JAVA-W14-19",
      "type": "mc",
      "q": "Q19. 모든 Donut 인스턴스가 공유하며 초기화 뒤 다시 대입할 수 없는 int 값 상수의 선언은?",
      "c": [
        "static int LIMIT = 10;",
        "final int LIMIT = 10;",
        "private int LIMIT = 10;",
        "static final int LIMIT = 10;"
      ],
      "a": 3,
      "ex": [
        "공유되지만 값을 다시 대입할 수 있습니다.",
        "재대입은 제한되지만 인스턴스 필드입니다.",
        "private은 접근 범위를 제한하며 공유나 재대입을 제어하지 않습니다.",
        "static으로 클래스에 하나를 두고 final로 초기화 뒤 재대입을 금지합니다."
      ],
      "source": "java2.pdf 8, 10, 14, 15쪽",
      "sourceLocations": [
        {
          "file": "java2.pdf",
          "pages": [
            8,
            10,
            14,
            15
          ]
        }
      ]
    },
    {
      "id": "JAVA-W14-20",
      "type": "mc",
      "q": "Q20. 강의의 String 불변 객체 예제에서 두 변수의 출력 순서는?\nString a = \"초코\";\nString b = a;\na = \"딸기\";\nSystem.out.println(a);\nSystem.out.println(b);",
      "c": [
        "딸기 → 딸기",
        "딸기 → 초코",
        "초코 → 초코",
        "초코 → 딸기"
      ],
      "a": 1,
      "ex": [
        "a의 재대입은 b의 참조에 영향을 주지 않습니다.",
        "a가 다른 문자열을 참조하게 되고 b는 기존 초코 문자열을 계속 가리킵니다.",
        "String 객체의 불변성은 변수 a의 재대입을 막지 않습니다.",
        "다시 대입한 대상은 b가 아니라 a입니다."
      ],
      "source": "java2.pdf 15, 16쪽",
      "sourceLocations": [
        {
          "file": "java2.pdf",
          "pages": [
            15,
            16
          ]
        }
      ],
      "codeQuestion": true
    },
    {
      "id": "JAVA-W14-21",
      "type": "mc",
      "q": "Q21. 체크 예외와 비체크 예외를 구분한 설명으로 알맞은 것은?",
      "c": [
        "체크 예외는 컴파일 중에만 실제로 발생하고 비체크 예외는 실행 중에만 발생한다.",
        "비체크 예외가 나올 수 있는 코드에는 항상 throws가 필요하다.",
        "체크 예외는 컴파일러가 처리 또는 선언 여부를 검사하고, 비체크 예외는 이를 강제하지 않는다.",
        "비체크 예외는 try-catch로 처리할 수 없다."
      ],
      "a": 2,
      "ex": [
        "체크 예외도 실행 중에 발생할 수 있으며 컴파일러가 확인하는 것은 처리 여부입니다.",
        "비체크 예외는 처리나 선언을 컴파일러가 강제하지 않습니다.",
        "체크 예외는 catch로 처리하거나 throws로 선언할 수 있습니다. 컴파일 시점에 검사하는 것은 처리 여부입니다.",
        "강의의 배열 범위 오류처럼 비체크 예외도 catch에서 처리할 수 있습니다."
      ],
      "source": "java2.pdf 17, 18쪽",
      "sourceLocations": [
        {
          "file": "java2.pdf",
          "pages": [
            17,
            18
          ]
        }
      ]
    },
    {
      "id": "JAVA-W14-22",
      "type": "mc",
      "q": "Q22. 강의의 도넛 주문 예제는 길이 4인 배열을 쓰며, 배열 범위 예외를 먼저 잡은 뒤 일반 Exception을 잡는다. 사용자가 정수 4를 입력하면?",
      "c": [
        "메뉴 번호 오류를 처리하고 finally는 건너뛴다.",
        "숫자 입력 오류만 출력한다.",
        "네 번째 메뉴의 가격을 정상적으로 출력한다.",
        "메뉴 번호 오류를 처리한 뒤 finally의 감사 문구를 출력한다."
      ],
      "a": 3,
      "ex": [
        "해당 예외를 잡고 흐름을 벗어날 때 finally도 실행됩니다.",
        "4 자체는 정수로 읽을 수 있어 입력 형식 오류가 아닙니다.",
        "길이 4인 배열의 마지막 인덱스는 3입니다.",
        "정수 읽기는 성공하지만 유효한 배열 인덱스는 0~3이므로 첫 catch를 거친 후 finally가 실행됩니다."
      ],
      "source": "java2.pdf 19, 20, 21쪽",
      "sourceLocations": [
        {
          "file": "java2.pdf",
          "pages": [
            19,
            20,
            21
          ]
        }
      ]
    },
    {
      "id": "JAVA-W14-23",
      "type": "mc",
      "q": "Q23. 같은 도넛 주문 예제에서 Scanner.nextInt()가 입력 abc를 읽으려 하면 어느 흐름이 맞는가?",
      "c": [
        "일반 Exception을 처리하는 catch를 거쳐 finally가 실행된다.",
        "배열 범위 예외를 처리하는 catch로 바로 이동한다.",
        "abc가 인덱스 0으로 자동 변환되어 주문을 처리한다.",
        "예외가 생기는 즉시 finally를 건너뛴다."
      ],
      "a": 0,
      "ex": [
        "정수 형식 불일치 예외가 배열 조회 전에 발생하여 일반 catch 블록에서 처리됩니다.",
        "정수 변환에서 예외가 발생하므로 그 뒤의 배열 접근에는 이르지 않습니다.",
        "nextInt()는 정수가 아닌 토큰을 자동으로 0으로 바꾸지 않습니다.",
        "이 예제에서는 catch에서 입력 오류를 처리한 뒤 finally가 실행됩니다."
      ],
      "source": "java2.pdf 19, 20, 21쪽",
      "sourceLocations": [
        {
          "file": "java2.pdf",
          "pages": [
            19,
            20,
            21
          ]
        }
      ]
    },
    {
      "id": "JAVA-W14-24",
      "type": "mc",
      "q": "Q24. Java 클래스 상속에 대해 강의의 Donut 계층도가 보여 주는 내용은?",
      "c": [
        "하위 클래스는 서로 다른 부모 클래스 두 개를 extends로 함께 지정할 수 있다.",
        "직접 부모가 하나면 그 부모에게는 상위 클래스가 있을 수 없다.",
        "한 클래스의 직접 부모 클래스는 하나지만 상속 계층은 여러 단계가 될 수 있다.",
        "상속받은 클래스에는 기능을 추가하거나 바꿀 수 없다."
      ],
      "a": 2,
      "ex": [
        "Java의 클래스 상속은 직접 부모 클래스 하나만 허용합니다.",
        "한 단계의 직접 상속 제한과 여러 단계의 상속 깊이는 별개입니다.",
        "예제에는 Object에서 여러 단계로 이어지는 계층이 있고 클래스 다중 상속은 허용되지 않습니다.",
        "자식 클래스는 기능을 추가하거나 허용되는 메서드를 재정의할 수 있습니다."
      ],
      "source": "java1.pdf 3쪽 / java2.pdf 23, 24쪽",
      "sourceLocations": [
        {
          "file": "java1.pdf",
          "pages": [
            3
          ]
        },
        {
          "file": "java2.pdf",
          "pages": [
            23,
            24
          ]
        }
      ]
    },
    {
      "id": "JAVA-W14-25",
      "type": "mc",
      "q": "Q25. 강의의 super 예제에서 Donut.name은 \"기본 도넛\", ChocoDonut.name은 \"초코 도넛\"이다. ChocoDonut의 printName()에서 name과 super.name을 순서대로 읽으면?",
      "c": [
        "기본 도넛 → 초코 도넛",
        "초코 도넛 → 기본 도넛",
        "초코 도넛 → 초코 도넛",
        "기본 도넛 → 기본 도넛"
      ],
      "a": 1,
      "ex": [
        "자식 필드와 부모 필드의 참조 순서를 뒤집었습니다.",
        "name은 자식이 선언한 필드이고 super.name은 부모의 필드를 명시합니다.",
        "super.name은 자식 필드가 아니라 부모 필드를 가리킵니다.",
        "자식 클래스가 같은 이름의 필드를 선언했으므로 한정어가 없는 name은 자식 필드입니다."
      ],
      "source": "java2.pdf 25쪽",
      "sourceLocations": [
        {
          "file": "java2.pdf",
          "pages": [
            25
          ]
        }
      ]
    },
    {
      "id": "JAVA-W14-26",
      "type": "mc",
      "q": "Q26. Donut 타입의 변수에 ChocoDonut 객체를 담았다. 두 클래스에 선언된 같은 인스턴스 메서드 describe()를 ChocoDonut이 @Override로 재정의했다면 describe() 호출 결과는?",
      "c": [
        "변수 선언 타입이 Donut이므로 언제나 Donut의 구현이 실행된다.",
        "부모와 자식의 메서드가 자동으로 차례대로 실행된다.",
        "@Override가 붙으면 런타임에 두 메서드 중 하나를 임의 선택한다.",
        "ChocoDonut의 재정의 메서드가 실행된다."
      ],
      "a": 3,
      "ex": [
        "선언 타입과 실제 객체 타입을 구분해야 합니다. 이 호출은 실제 객체 구현으로 연결됩니다.",
        "부모 구현을 함께 실행하려면 자식 메서드에서 명시적으로 호출해야 합니다.",
        "@Override는 컴파일 시 재정의 여부를 검사하도록 돕는 표시입니다.",
        "오버라이딩된 인스턴스 메서드는 실제 객체가 ChocoDonut이므로 그 구현이 실행됩니다."
      ],
      "source": "java1.pdf 4쪽 / java2.pdf 26쪽",
      "sourceLocations": [
        {
          "file": "java1.pdf",
          "pages": [
            4
          ]
        },
        {
          "file": "java2.pdf",
          "pages": [
            26
          ]
        }
      ]
    }
  ],
  "정보보안실무": [
    {
      "id": 1,
      "type": "mc",
      "q": "(힌트) [정보보안 1장 · 보안의 3대 요소]\n다음 설명이 의미하는 보안 요소는?\n\n“비인가된 자에 의한 정보의 변경·삭제·생성 등으로부터 보호하여 정보의 정확성과 완전성이 보장되어야 한다.”",
      "c": [
        "기밀성(Confidentiality)",
        "무결성(Integrity)",
        "가용성(Availability)",
        "인증(Authentication)"
      ],
      "a": 1,
      "ex": [
        "기밀성은 인가되지 않은 정보 열람이나 노출을 막는 속성입니다.",
        "무결성은 정보가 허가되지 않은 방법으로 변조·삭제·생성되지 않도록 정확성과 완전성을 유지하는 속성입니다.",
        "가용성은 필요한 시점에 정보나 서비스를 이용할 수 있게 하는 속성입니다.",
        "인증은 사용자의 신원이나 메시지 송신자의 정당성을 확인하는 서비스입니다."
      ],
      "source": "01장 교안 6~7, 19슬라이드; 시험 힌트 1"
    },
    {
      "id": 2,
      "type": "mc",
      "q": "(힌트) [정보보안 1장 · 보안 서비스]\n다음 중 보안 서비스에 관한 설명으로 올바른 것은?",
      "c": [
        "무결성은 시스템을 언제나 이용할 수 있도록 보장하는 것이다.",
        "접근 제어는 모든 사용자가 권한 없이 자원을 이용하도록 허용하는 것이다.",
        "부인봉쇄(부인방지)는 송신·수신 사실을 나중에 부인하지 못하게 하는 것이다.",
        "기밀성은 서비스 장애 후 복구 시간을 줄이는 것만을 의미한다."
      ],
      "a": 2,
      "ex": [
        "언제든 서비스를 이용할 수 있게 하는 성질은 가용성입니다. 무결성은 메시지 변조 방지입니다.",
        "접근 제어는 비인가 접근을 제한하는 것이며 무조건 허용하는 기능이 아닙니다.",
        "강의자료의 ‘부인봉쇄–송수신 사실 부인방지’에 해당하므로 옳습니다.",
        "기밀성은 정보 유출과 비인가 열람을 막는 것이며 서비스 복구시간과는 다릅니다."
      ],
      "source": "01장 교안 20슬라이드; 시험 힌트 2 (힌트는 옳은 설명을 고르도록 제시됨)"
    },
    {
      "id": 3,
      "type": "mc",
      "q": "(힌트) [정보보안 1장 · 보호 대상]\n다음 중 정보시스템의 일반적인 보호 대상과 가장 거리가 먼 것은?",
      "c": [
        "업무 처리 소프트웨어",
        "저장된 업무 데이터",
        "시스템을 연결하는 네트워크",
        "업무 시스템과 관계없는 개인의 주말 취미 선택"
      ],
      "a": 3,
      "ex": [
        "소프트웨어는 무단 변경·악성코드 등으로부터 보호해야 할 정보시스템 자산입니다.",
        "데이터는 유출·훼손·손실로부터 보호해야 할 대표적인 자산입니다.",
        "네트워크도 가용성 및 안전한 통신을 위해 보호해야 할 구성 요소입니다.",
        "업무 시스템과 무관한 개인적 취미 선택은 제시된 다른 보기와 달리 해당 정보시스템의 직접적인 보호 대상으로 보기 어렵습니다. 강의 슬라이드 원래 보기에는 ‘물적 요소’가 있으나 물리 자산 또한 보안 보호 대상이 될 수 있어, 정답이 모호하지 않도록 이 보기를 조정했습니다."
      ],
      "source": "01장 교안 21슬라이드; 시험 힌트 3 (원 자료 보기의 모호성을 제거)"
    },
    {
      "id": 4,
      "type": "mc",
      "q": "(힌트) [정보보안 1장 · 보안 공격]\n암호화된 메시지의 내용은 해독하지 못해도 송신자·수신자 신원, 메시지의 존재 또는 통신 패턴 정보를 알아내는 공격은?",
      "c": [
        "메시지 삭제 공격",
        "트래픽 분석(Traffic Analysis)",
        "메시지 변조 공격",
        "재생 공격(Replay Attack)"
      ],
      "a": 1,
      "ex": [
        "메시지 삭제는 전송된 메시지를 제거해 통신을 방해하는 행위로, 통신 메타데이터 관찰과 구분됩니다.",
        "트래픽 분석은 내용을 읽지 않고 통신 여부, 상대, 양·시각 같은 주변 정보를 관찰해 정보를 유추하는 공격입니다.",
        "메시지 변조는 내용 자체를 변경하는 공격입니다.",
        "재생 공격은 획득한 메시지를 다시 전송하는 공격입니다."
      ],
      "source": "01장 교안 14~15, 22슬라이드; 시험 힌트 4"
    },
    {
      "id": 5,
      "type": "mc",
      "q": "(힌트) [정보보안 1장 · 송신자 A → 수신자 B]\nA가 B에게 보낸 메시지가 전송 과정에서 변경되지 않았는지를 검증하는 보안 서비스는?",
      "c": [
        "무결성(Integrity)",
        "가용성(Availability)",
        "인증(Authentication)",
        "부인봉쇄(Non-repudiation)"
      ],
      "a": 0,
      "ex": [
        "무결성 서비스는 송신 이후 메시지가 바뀌지 않았는지 확인하는 데 대응합니다.",
        "가용성은 서비스가 필요한 시점에 사용 가능하도록 하는 성질입니다.",
        "인증은 보내는 주체가 주장한 신원과 일치하는지 확인합니다.",
        "부인봉쇄는 송수신 사실을 나중에 부인하지 못하게 하는 서비스입니다."
      ],
      "source": "01장 교안 23슬라이드; 시험 힌트 주관식 1 → 객관식"
    },
    {
      "id": 6,
      "type": "mc",
      "q": "(힌트) [정보보안 1장 · 송신자 A → 수신자 B]\nB가 받은 메시지를 정말 A가 보냈는지 확인하는 보안 서비스는?",
      "c": [
        "기밀성(Confidentiality)",
        "가용성(Availability)",
        "인증(Authentication)",
        "무결성(Integrity)"
      ],
      "a": 2,
      "ex": [
        "기밀성은 제3자가 메시지 내용을 보지 못하게 합니다.",
        "가용성은 정상적인 이용 시점에 서비스가 제공되는지와 관련됩니다.",
        "인증은 송신자의 신원을 검증하는 서비스입니다. 시험 힌트에도 정답이 ‘인증’으로 표시되어 있습니다.",
        "무결성은 내용의 변경 여부를 확인하는 것으로 송신자의 신원 검증과 개념을 구분합니다."
      ],
      "source": "01장 교안 23슬라이드; 시험 힌트 주관식 2 → 객관식"
    },
    {
      "id": 7,
      "type": "mc",
      "q": "(힌트) [정보보안 1장 · 송신자 A → 수신자 B]\n메시지가 전송되는 동안 공격자에게 내용이 노출되는 위협에 대응하는 보안 서비스는?",
      "c": [
        "부인봉쇄(Non-repudiation)",
        "기밀성(Confidentiality)",
        "가용성(Availability)",
        "무결성(Integrity)"
      ],
      "a": 1,
      "ex": [
        "부인봉쇄는 송수신 사실에 대한 사후 부인을 방지합니다.",
        "기밀성은 허가되지 않은 자가 전송 중 메시지 내용을 읽거나 알아내지 못하도록 보호합니다.",
        "가용성은 정상적인 서비스 제공 여부에 관한 요소입니다.",
        "무결성은 메시지 내용이 변조되지 않았는지를 보호합니다."
      ],
      "source": "01장 교안 5, 23슬라이드; 시험 힌트 주관식 3 → 객관식"
    },
    {
      "id": 8,
      "type": "mc",
      "q": "(힌트) [정보보안 1장 · 취약점]\n“정보시스템 또는 정보보호시스템의 결함이나 손실에 의해 발생하고, 보호 대책·진단·패치를 통해 감소시킬 수 있지만 새롭게 발견되므로 완전히 제거하기 어려운 것”은?",
      "c": [
        "보안 정책(Security Policy)",
        "침해 사고(Security Incident)",
        "보안 등급(Security Level)",
        "취약점(Vulnerability)"
      ],
      "a": 3,
      "ex": [
        "보안 정책은 조직이 정한 보안 원칙과 규칙입니다. 시스템 결함 자체를 뜻하지 않습니다.",
        "침해 사고는 실제 보안 침해가 일어난 사건으로, 시스템에 잠재된 결함과 구분됩니다.",
        "보안 등급은 보안 수준을 분류한 것으로 설명의 대상이 아닙니다.",
        "취약점은 시스템의 결함·약점으로, 개선할 수는 있으나 새로운 취약점이 계속 발견될 수 있습니다. 강의자료 24슬라이드에서 ‘진단과 패치’의 문맥으로 제시한 용어입니다."
      ],
      "source": "01장 교안 24슬라이드; 시험 힌트 8"
    },
    {
      "id": 9,
      "type": "mc",
      "q": "(힌트) [Chapter 03 · hosts 파일]\nDNS가 보편화되기 전에 이름을 IP 주소에 대응시키는 데 사용했고, 지금도 테스트·특정 서버 연결 등에 활용되는 파일은?",
      "c": [
        "hosts 파일",
        "resolv.conf 파일",
        "named.conf 파일",
        "passwd 파일"
      ],
      "a": 0,
      "ex": [
        "hosts 파일은 호스트명과 IP 주소의 대응 관계를 로컬에 기록합니다. 강의자료에서는 Windows의 system32\\drivers\\etc\\hosts, Linux의 /etc/hosts 경로를 예로 듭니다.",
        "resolv.conf는 Linux에서 사용할 DNS 서버 설정을 기록하는 파일로, hosts와 목적이 다릅니다.",
        "named.conf는 DNS 서버의 서비스·영역 설정에 사용되는 파일로, 로컬 호스트명 매핑 파일이 아닙니다.",
        "passwd 파일은 Linux 사용자 계정과 관련된 파일로, DNS 이전 이름 해석 용도가 아닙니다."
      ],
      "source": "ch03 Whois와 DNS 조사 10~12슬라이드; 시험 힌트 Chapter3 p11~12"
    },
    {
      "id": 10,
      "type": "mc",
      "q": "(힌트) [Chapter 03 · DNS]\nDNS(Domain Name System)의 역할을 가장 올바르게 설명한 것은?",
      "c": [
        "DNS는 모든 웹 페이지의 내용을 암호화한다.",
        "DNS는 패킷이 통과하는 모든 라우터의 물리적 위치를 기록한다.",
        "DNS는 도메인 이름과 IP 주소 등 관련 자원 정보를 계층적으로 조회·해석한다.",
        "DNS는 사용자의 비밀번호를 운영체제에 저장하는 기능이다."
      ],
      "a": 2,
      "ex": [
        "웹 통신 암호화는 HTTPS/TLS 등과 연관되며 DNS의 주된 역할이 아닙니다.",
        "패킷 경로 추적은 traceroute 같은 도구가 수행하는 기능이며 DNS 자체의 역할이 아닙니다.",
        "DNS는 도메인 이름을 IP 주소 등 DNS 레코드 정보와 연결하며 Root(.)를 최상위로 하는 계층적 이름 체계를 가집니다.",
        "비밀번호 저장은 DNS의 목적이 아닙니다."
      ],
      "source": "ch03 Whois와 DNS 조사 15~18슬라이드; 시험 힌트 Chapter3 p5, p17 주관식 → 객관식"
    },
    {
      "id": 11,
      "type": "mc",
      "q": "(힌트) [Chapter 03 · DNS 조사 도구]\n강의자료에서 DNS 서버를 지정하고 특정 도메인의 DNS 정보를 조회하는 실습에 사용한 명령줄 도구는?",
      "c": [
        "tracert",
        "nslookup",
        "netstat",
        "ipconfig /flushdns"
      ],
      "a": 1,
      "ex": [
        "tracert는 Windows에서 목적지까지 네트워크 경로를 추적하는 명령입니다.",
        "nslookup은 DNS 질의를 수행하는 도구입니다. 강의자료의 실습 3-3에서는 nslookup을 실행한 뒤 server 및 set type=ns 등을 사용합니다.",
        "netstat는 네트워크 연결 상태를 확인하는 데 사용되며 DNS 레코드 질의의 대표 도구는 아닙니다.",
        "ipconfig /flushdns는 로컬 DNS 캐시를 지우는 기능이지 DNS 레코드 조회 도구는 아닙니다."
      ],
      "source": "ch03 Whois와 DNS 조사 27~29슬라이드; 시험 힌트 Chapter3 p28 주관식 → 객관식"
    },
    {
      "id": 12,
      "type": "mc",
      "q": "(힌트) [Chapter 04 · 스팸 메일 대응]\n도메인 소유자가 메일 발송을 허용한 서버를 DNS에 등록하고, 수신 측에서 실제 발신 서버가 등록된 서버인지 대조하여 발신자 위조를 탐지하는 기술은?",
      "c": [
        "FTP(File Transfer Protocol)",
        "ARP(Address Resolution Protocol)",
        "NAT(Network Address Translation)",
        "SPF(Sender Policy Framework)"
      ],
      "a": 3,
      "ex": [
        "FTP는 파일 전송 프로토콜이며 메일 서버 발신자 검증과 직접 관련이 없습니다.",
        "ARP는 로컬 네트워크에서 IP 주소에 해당하는 MAC 주소를 알아내는 프로토콜입니다.",
        "NAT는 네트워크 주소를 변환하는 기능으로 DNS에 허용 발송 서버를 등록하는 메일 인증 기술이 아닙니다.",
        "SPF는 도메인의 허용 메일 발송 서버 정보를 DNS에 공개하고 수신 측이 발신 IP와 대조하는 기술입니다. 시험 힌트의 설명과 일치하며 Chapter 04 강의자료에 SPF 결과표가 제시됩니다."
      ],
      "source": "ch04 IP 주소 추적 14슬라이드의 SPF 결과 표; 시험 힌트 Chapter4 p16"
    },
    {
      "id": 13,
      "type": "mc",
      "q": "(힌트) [Chapter 04 · 이메일 헤더]\n이메일이 여러 메일 서버를 거쳐 전달된 경로와 발송 IP를 추적할 때 주로 확인하는 메일 헤더 항목은?",
      "c": [
        "Received",
        "Subject",
        "Content-Type",
        "Date"
      ],
      "a": 0,
      "ex": [
        "Received 헤더에는 메일을 전달받은 서버가 기록한 이전 서버 정보와 IP 등이 포함되어 있어 전달 경로를 추적할 때 참고합니다. 중간 서버 IP와 실제 발신자 IP가 반드시 같지는 않으므로 단계별로 분석해야 합니다.",
        "Subject는 메일 제목으로 발송 경로의 서버 IP를 나타내는 헤더가 아닙니다.",
        "Content-Type은 본문 데이터 형식을 나타내며 전달 경로 추적 항목은 아닙니다.",
        "Date는 발신 측 날짜·시간을 나타내며 중간 메일 서버 IP의 직접적인 기록은 아닙니다."
      ],
      "source": "ch04 IP 주소 추적 10~13슬라이드의 Received 헤더 화면; 시험 힌트 Chapter4 p17"
    },
    {
      "id": 14,
      "type": "mc",
      "q": "(힌트) [Chapter 04 · IP 추적 도구/기능]\nChapter 04의 메일을 통한 IP 추적 실습처럼, 받은 이메일의 서버 경로와 IP 정보를 조사하려면 먼저 어떤 기능을 사용해야 하는가?",
      "c": [
        "메일의 제목만 검색하는 검색창",
        "브라우저의 글꼴 설정 메뉴",
        "메일의 ‘원본 보기’(전체 헤더 확인) 기능",
        "파일 탐색기의 휴지통"
      ],
      "a": 2,
      "ex": [
        "메일 제목만으로는 Received 등 전달 서버 경로가 확인되지 않습니다.",
        "브라우저 글꼴 설정은 이메일 전송 경로 및 IP 추적과 무관합니다.",
        "강의자료에서는 받은 메일의 전체 내용을 ‘원본 보기’로 확인한 뒤 Received 등의 헤더를 분석하며, 별도 Messageheader 분석 도구의 예시도 제시합니다.",
        "휴지통은 삭제 파일 관리 기능이며 이메일 IP 추적에 필요한 헤더 정보를 제공하지 않습니다."
      ],
      "source": "ch04 IP 주소 추적 8~15슬라이드의 메일 원본 보기와 메일 헤더 분석; 시험 힌트 Chapter4 p9~13 주관식 → 객관식"
    }
  ],
  "생성형챗봇디자인": [
    {
      "id": "CHAT-W14-01",
      "type": "mc",
      "q": "Q01. 사용자 목적에 맞는 GPTs 챗봇을 만든다는 설명으로 가장 알맞은 것은?",
      "c": [
        "챗봇을 만들 때마다 언어 모델의 가중치를 처음부터 학습한다.",
        "GPT 스토어에 올린 챗봇만 맞춤 지침을 따를 수 있다.",
        "기존 GPT 모델에 목적별 지침과 프롬프트를 설정한다.",
        "챗봇의 이름만 설정하면 답변 범위도 자동으로 고정된다."
      ],
      "a": 2,
      "ex": [
        "맞춤 지침 구성에 모델의 사전 학습을 반복할 필요는 없습니다.",
        "GPT 스토어는 이미 만든 GPT를 찾아 쓰는 기능이며 지침 적용 여부를 결정하지 않습니다.",
        "GPTs는 기존 언어 모델을 사용하며 지침에 맞게 동작하는 챗봇을 구성할 수 있습니다.",
        "답변 범위와 행동은 이름보다 구체적인 지침과 프롬프트로 설정합니다."
      ],
      "source": "생성형1.pdf 2쪽",
      "sourceLocations": [
        {
          "file": "생성형1.pdf",
          "pages": [
            2
          ]
        }
      ]
    },
    {
      "id": "CHAT-W14-02",
      "type": "mc",
      "q": "Q02. 강의의 연말정산 도우미 예제처럼 특정 연도 안내 PDF를 근거로만 답하게 하려면 어떤 구성이 적절한가?",
      "c": [
        "안내 PDF를 지식에 올리고 웹 브라우징을 끈다.",
        "PDF를 지식에 올리는 대신 웹 브라우징만 켠다.",
        "이미지 생성 기능을 켜고 PDF는 챗봇 이름에 적는다.",
        "파일 없이 외부 API 작업부터 추가한다."
      ],
      "a": 0,
      "ex": [
        "예제는 해당 연도 안내 파일을 지식으로 등록하고 업로드 자료를 기준으로 응답하도록 구성합니다.",
        "웹 브라우징만으로는 지정된 PDF를 근거 자료로 등록할 수 없습니다.",
        "이미지 생성과 이름 설정으로는 본문 내용을 근거로 제공할 수 없습니다.",
        "예제의 목적은 업로드 문서 기반 질의응답이므로 외부 서비스 연결이 필요하지 않습니다."
      ],
      "source": "생성형1.pdf 3, 4쪽",
      "sourceLocations": [
        {
          "file": "생성형1.pdf",
          "pages": [
            3,
            4
          ]
        }
      ]
    },
    {
      "id": "CHAT-W14-03",
      "type": "mc",
      "q": "Q03. 질문이 들어올 때 관련 문서 내용을 찾아 답변 작성에 제공하는 RAG의 흐름은?",
      "c": [
        "답변 생성 → 문서 검색 없이 답변을 정답으로 확정",
        "질문을 받을 때마다 전체 모델 재학습 → 문서 제거 → 답변 생성",
        "문서 검색 → 사용자 질문을 삭제 → 검색 결과와 무관한 답변 생성",
        "관련 문서 검색 → 검색 결과를 문맥에 제공 → 답변 생성"
      ],
      "a": 3,
      "ex": [
        "관련 문서를 가져오는 단계가 빠졌습니다.",
        "질문마다 모델 가중치를 재학습할 필요는 없습니다.",
        "관련 문서와 질문을 함께 사용해야 의도한 답변을 만들 수 있습니다.",
        "검색한 근거를 모델의 답변 작성에 활용하는 것이 핵심입니다."
      ],
      "source": "생성형1.pdf 3, 4쪽 / 생성형3.pdf 5, 6, 8쪽",
      "sourceLocations": [
        {
          "file": "생성형1.pdf",
          "pages": [
            3,
            4
          ]
        },
        {
          "file": "생성형3.pdf",
          "pages": [
            5,
            6,
            8
          ]
        }
      ]
    },
    {
      "id": "CHAT-W14-04",
      "type": "mc",
      "q": "Q04. 강의의 GPT 구성 예제에서 외부 서비스 API를 호출해 실시간 정보를 가져오려면 어느 기능을 구성하는가?",
      "c": [
        "지식(Knowledge) 파일 업로드",
        "작업(Actions)",
        "이미지 생성",
        "코드 인터프리터 및 데이터 분석만 활성화"
      ],
      "a": 1,
      "ex": [
        "지식은 업로드 파일을 답변에 활용하기 위한 설정입니다.",
        "작업은 GPT가 외부 서비스를 호출할 수 있게 구성하는 기능입니다.",
        "이미지 생성은 그림을 만드는 기능입니다.",
        "파일 분석 기능을 켜는 것만으로 외부 API 작업의 호출 규격이 등록되지는 않습니다."
      ],
      "source": "생성형1.pdf 4, 5, 6쪽",
      "sourceLocations": [
        {
          "file": "생성형1.pdf",
          "pages": [
            4,
            5,
            6
          ]
        }
      ]
    },
    {
      "id": "CHAT-W14-05",
      "type": "mc",
      "q": "Q05. 외부 서비스에서 사용자 로그인과 권한 위임이 필요한 경우, 강의가 설명한 인증 방식은?",
      "c": [
        "OAuth",
        "없음",
        "API 키",
        "스키마 URL에서 가져오기"
      ],
      "a": 0,
      "ex": [
        "OAuth는 사용자 계정에 대해 제한된 접근 권한을 위임하는 경우에 해당합니다.",
        "인증이 필요 없는 서비스에 사용하는 설정입니다.",
        "고유 키로 요청을 식별하거나 인증하는 방식입니다. 사용자의 계정 권한을 위임한다는 설명에 해당하는 것은 OAuth입니다.",
        "스키마를 불러오는 방법이며 인증 유형이 아닙니다."
      ],
      "source": "생성형1.pdf 6, 7쪽",
      "sourceLocations": [
        {
          "file": "생성형1.pdf",
          "pages": [
            6,
            7
          ]
        }
      ]
    },
    {
      "id": "CHAT-W14-06",
      "type": "mc",
      "q": "Q06. GPT 작업의 OpenAPI 스키마와 인증 설정이 맡는 역할은 어떻게 다른가?",
      "c": [
        "스키마는 사용자 권한만 확인하고, 인증은 API 구조를 작성한다.",
        "스키마 URL을 입력하면 서비스의 인증 정책이 자동으로 사라진다.",
        "스키마는 API 구조와 사용 방식을 설명하고, 인증은 접근 주체나 권한을 확인한다.",
        "인증이 없어야만 OpenAPI 스키마를 작성할 수 있다."
      ],
      "a": 2,
      "ex": [
        "두 설정의 역할이 뒤바뀌었습니다.",
        "URL은 스키마를 불러오는 경로이며 서비스의 인증 요구와는 별개입니다.",
        "스키마와 인증은 각각 호출 방법과 접근 확인을 담당합니다.",
        "인증이 필요한 API도 호출 방식을 스키마로 설명할 수 있습니다."
      ],
      "source": "생성형1.pdf 7쪽",
      "sourceLocations": [
        {
          "file": "생성형1.pdf",
          "pages": [
            7
          ]
        }
      ]
    },
    {
      "id": "CHAT-W14-07",
      "type": "mc",
      "q": "Q07. 강의에서 SerpAPI를 챗봇과 연동한 목적은?",
      "c": [
        "PC에서 공개 가중치 LLM의 추론을 실행하기 위해",
        "네이버·유튜브 등 여러 검색 서비스의 결과를 API로 가져오기 위해",
        "검색 결과를 저장할 때마다 GPT의 가중치를 재학습하기 위해",
        "업로드한 PDF에 있는 문장만 찾도록 고정하기 위해"
      ],
      "a": 1,
      "ex": [
        "로컬 모델 구동은 강의에서 Ollama와 같은 실행 프로그램의 역할입니다.",
        "SerpAPI 예제는 다양한 검색 서비스의 결과를 GPT에서 활용하는 방법을 보여 줍니다.",
        "예제에서는 API 호출을 통해 검색 결과를 가져옵니다.",
        "이 예제는 외부 검색 결과를 가져오며 지정된 PDF의 지식 활용과 용도가 다릅니다."
      ],
      "source": "생성형1.pdf 8, 9쪽",
      "sourceLocations": [
        {
          "file": "생성형1.pdf",
          "pages": [
            8,
            9
          ]
        }
      ]
    },
    {
      "id": "CHAT-W14-08",
      "type": "mc",
      "q": "Q08. 이미 받은 모델로 오프라인 추론을 하려는 상황을 설명한 것으로 알맞은 것은?",
      "c": [
        "로컬 AI라면 설치 파일과 모델을 처음 받을 때도 인터넷을 이용할 수 없다.",
        "로컬 모델도 질문마다 외부 데이터센터에서 추론해야 한다.",
        "로컬로 실행하면 외부 API를 써도 데이터 전송이 자동으로 차단된다.",
        "모델과 실행 환경이 준비되어 있고 외부 API가 필요 없다면 내 PC에서 추론할 수 있다."
      ],
      "a": 3,
      "ex": [
        "모델 다운로드나 업데이트에는 인터넷을 사용할 수 있습니다.",
        "내 PC나 자체 서버에서 추론하는 것이 로컬 AI의 특징입니다.",
        "외부 API를 호출하는 기능이 있다면 구성에 따라 외부 전송이 일어날 수 있습니다.",
        "완전히 로컬로 구성하면 준비 이후의 추론을 오프라인에서 수행할 수 있습니다."
      ],
      "source": "생성형1.pdf 10, 11, 12쪽 / 생성형2.pdf 1쪽 / 생성형3.pdf 4쪽",
      "sourceLocations": [
        {
          "file": "생성형1.pdf",
          "pages": [
            10,
            11,
            12
          ]
        },
        {
          "file": "생성형2.pdf",
          "pages": [
            1
          ]
        },
        {
          "file": "생성형3.pdf",
          "pages": [
            4
          ]
        }
      ]
    },
    {
      "id": "CHAT-W14-09",
      "type": "mc",
      "q": "Q09. Qwen과 Gemma를 전환해 가며 Ollama에서 실습할 때 각 요소의 역할로 알맞은 것은?",
      "c": [
        "Ollama가 학습된 모델이고, Qwen과 Gemma는 실행 프로그램이다.",
        "Qwen은 모델이지만 Gemma는 Ollama에 접속하는 네트워크 프로토콜이다.",
        "Qwen과 Gemma는 모델이고, Ollama는 모델을 로딩하고 추론을 관리하는 실행 프로그램이다.",
        "Ollama는 모델 가중치이고, Qwen과 Gemma는 그 가중치를 실행하는 GPU 제품이다."
      ],
      "a": 2,
      "ex": [
        "모델과 실행 프로그램의 역할을 뒤바꿨습니다.",
        "Gemma도 모델 계열입니다.",
        "모델의 가중치가 언어 생성 능력을 제공하고 실행 프로그램이 그 모델의 추론을 관리합니다.",
        "두 모델 이름은 GPU 제품 이름이 아닙니다."
      ],
      "source": "생성형1.pdf 11, 13쪽 / 생성형2.pdf 2, 3쪽 / 생성형3.pdf 7쪽",
      "sourceLocations": [
        {
          "file": "생성형1.pdf",
          "pages": [
            11,
            13
          ]
        },
        {
          "file": "생성형2.pdf",
          "pages": [
            2,
            3
          ]
        },
        {
          "file": "생성형3.pdf",
          "pages": [
            7
          ]
        }
      ]
    },
    {
      "id": "CHAT-W14-10",
      "type": "mc",
      "q": "Q10. 클라우드 방식과 완전 로컬 방식의 비용·데이터 처리를 비교한 설명으로 알맞은 것은?",
      "c": [
        "클라우드는 장비비만, 로컬은 API 사용료만 든다.",
        "클라우드는 서비스 정책과 구독·API 비용을, 로컬은 장비·전기·운영 비용과 구성에 따른 데이터 흐름을 확인한다.",
        "두 방식 모두 추론은 외부 서버에서 하므로 데이터 처리 조건이 같다.",
        "로컬 방식의 모델 성능은 하드웨어와 모델 규모의 영향을 받지 않는다."
      ],
      "a": 1,
      "ex": [
        "대표적인 비용 항목이 뒤바뀌었습니다.",
        "강의 비교표는 두 방식의 비용 발생 지점과 데이터 처리 조건을 구분합니다.",
        "완전 로컬 구성은 자체 기기나 서버에서 추론합니다.",
        "강의는 로컬 성능이 하드웨어와 모델 규모에 좌우된다고 설명합니다."
      ],
      "source": "생성형2.pdf 1쪽 / 생성형3.pdf 2, 4쪽",
      "sourceLocations": [
        {
          "file": "생성형2.pdf",
          "pages": [
            1
          ]
        },
        {
          "file": "생성형3.pdf",
          "pages": [
            2,
            4
          ]
        }
      ]
    },
    {
      "id": "CHAT-W14-11",
      "type": "mc",
      "q": "Q11. Llama 3 모델을 내려받기만 한 뒤 로컬 모델 목록을 확인하려면 예제의 어떤 명령을 순서대로 쓰는가?",
      "c": [
        "ollama run llama3 → ollama --version",
        "ollama list → ollama rm llama3",
        "ollama serve → ollama show llama3",
        "ollama pull llama3 → ollama list"
      ],
      "a": 3,
      "ex": [
        "run은 모델을 실행하고 --version은 Ollama 버전을 표시합니다.",
        "list는 다운로드하지 않으며 rm은 해당 모델을 제거합니다.",
        "serve는 서비스 시작, show는 모델 세부 정보 조회에 쓰입니다.",
        "pull은 내려받고 list는 로컬 모델 목록을 표시합니다."
      ],
      "source": "생성형2.pdf 4, 9, 10쪽",
      "sourceLocations": [
        {
          "file": "생성형2.pdf",
          "pages": [
            4,
            9,
            10
          ]
        }
      ]
    },
    {
      "id": "CHAT-W14-12",
      "type": "mc",
      "q": "Q12. Ollama 실습에서 Gemma 모델의 양자화 방식과 문맥 길이를 확인한 명령은?",
      "c": [
        "ollama show gemma4",
        "ollama --version",
        "ollama list",
        "ollama serve"
      ],
      "a": 0,
      "ex": [
        "show 출력에는 해당 모델의 양자화와 문맥 길이 등 세부 정보가 표시됩니다.",
        "Ollama 프로그램의 버전을 표시합니다.",
        "설치된 로컬 모델 목록을 보여 주는 용도입니다.",
        "Ollama 서비스를 시작하는 명령입니다."
      ],
      "source": "생성형2.pdf 4, 9, 11쪽",
      "sourceLocations": [
        {
          "file": "생성형2.pdf",
          "pages": [
            4,
            9,
            11
          ]
        }
      ]
    },
    {
      "id": "CHAT-W14-13",
      "type": "mc",
      "q": "Q13. 명령 결과를 받아 별도의 문자열 파싱 없이 개체 속성으로 필터링하려는 작업에 맞는 강의 설명은?",
      "c": [
        "CMD에서 결과가 자동으로 .NET 개체가 되므로 그대로 속성을 읽는다.",
        "CMD의 findstr가 결과를 .NET 개체로 변환하므로 그 속성을 사용한다.",
        "PowerShell에서 개체를 파이프라인으로 전달하고 속성을 사용한다.",
        "PowerShell에서도 파이프로 전달되는 모든 결과를 먼저 텍스트로 바꿔야 한다."
      ],
      "a": 2,
      "ex": [
        "강의에서 CMD의 일반 파이프라인 결과는 텍스트 스트림으로 설명합니다.",
        "findstr는 텍스트에서 패턴을 찾습니다.",
        "PowerShell의 Cmdlet은 구조화된 개체를 전달해 속성 기반 처리를 할 수 있습니다.",
        "개체를 전달하는 Cmdlet끼리는 텍스트 변환 없이 속성을 사용할 수 있습니다."
      ],
      "source": "생성형2.pdf 5, 6쪽",
      "sourceLocations": [
        {
          "file": "생성형2.pdf",
          "pages": [
            5,
            6
          ]
        }
      ]
    },
    {
      "id": "CHAT-W14-14",
      "type": "mc",
      "q": "Q14. 강의의 Windows PowerShell 별칭 표에서 파일 목록을 조회하고 작업 디렉터리를 이동하는 실제 Cmdlet의 순서는?",
      "c": [
        "Get-Alias → Clear-Host",
        "Copy-Item → Get-ChildItem",
        "Set-Location → Copy-Item",
        "Get-ChildItem → Set-Location"
      ],
      "a": 3,
      "ex": [
        "각각 별칭 조회와 화면 지우기입니다.",
        "각각 파일 복사와 목록 조회입니다.",
        "각각 디렉터리 이동과 파일 복사입니다.",
        "표에서 목록 조회 별칭 dir은 Get-ChildItem, 디렉터리 이동 별칭 cd는 Set-Location으로 연결됩니다."
      ],
      "source": "생성형2.pdf 7, 8쪽",
      "sourceLocations": [
        {
          "file": "생성형2.pdf",
          "pages": [
            7,
            8
          ]
        }
      ]
    },
    {
      "id": "CHAT-W14-15",
      "type": "mc",
      "q": "Q15. 강의의 Ollama 로컬 채팅 코드에서 여러 턴의 대화 문맥을 다음 요청에 전달하는 페이로드 항목은?",
      "c": [
        "model에 대화 전문을 넣는다.",
        "messages에 self.history와 새 사용자 발화 turn을 이어 붙인다.",
        "stream을 True에서 False로 바꾸어 이력을 전송한다.",
        "options의 temperature에 이전 발화를 저장한다."
      ],
      "a": 1,
      "ex": [
        "model은 실행 대상 모델을 지정하는 항목입니다.",
        "예제의 messages는 기존 대화 이력과 이번 사용자 발화를 합친 목록입니다.",
        "stream은 응답 수신 방식에 관한 설정입니다.",
        "temperature는 생성 설정이며 대화 이력을 담는 항목이 아닙니다."
      ],
      "source": "생성형2.pdf 12쪽",
      "sourceLocations": [
        {
          "file": "생성형2.pdf",
          "pages": [
            12
          ]
        }
      ]
    },
    {
      "id": "CHAT-W14-16",
      "type": "mc",
      "q": "Q16. 같은 모델을 검토할 때 데이터로 추가 학습하는 데 필요한 VRAM과 Q4 추론 표의 VRAM을 어떻게 읽어야 하는가?",
      "c": [
        "두 표의 작업과 기법을 먼저 구분해 각각의 조건에 맞는 수치를 본다.",
        "Q4 추론 표의 용량이 같으면 LoRA 학습도 항상 실행된다고 본다.",
        "표에서 같은 B 표기가 보이면 정밀도와 모델 구조를 확인할 필요가 없다.",
        "GPU 제품명만 같으면 두 표를 그대로 바꿔 쓸 수 있다."
      ],
      "a": 0,
      "ex": [
        "앞 표는 LoRA·QLoRA 기반 추가 학습이고 뒤 표는 Q4 Dense 추론 기준입니다.",
        "학습과 추론 표는 목적과 메모리 조건이 다릅니다.",
        "모델 구조와 정밀도는 적재량과 실행 조건에 영향을 줍니다.",
        "동일한 장비에서도 학습과 추론의 요구 메모리는 다릅니다."
      ],
      "source": "생성형3.pdf 1, 13쪽",
      "sourceLocations": [
        {
          "file": "생성형3.pdf",
          "pages": [
            1,
            13
          ]
        }
      ]
    },
    {
      "id": "CHAT-W14-17",
      "type": "mc",
      "q": "Q17. 강의의 Gemma 4 대화형 학습 데이터 예시에서 질문과 모델 답변의 role 값은 순서대로 무엇인가?",
      "c": [
        "model → user",
        "user → assistant",
        "system → model",
        "user → model"
      ],
      "a": 3,
      "ex": [
        "질문과 응답 역할이 뒤바뀌었습니다.",
        "다른 대화 형식에서 볼 수 있는 조합이지만 강의의 해당 Gemma 예제는 model입니다.",
        "system은 예제의 사용자 질문에 지정된 역할이 아닙니다.",
        "자료의 conversations 배열은 질문에 user, 모델 응답에 model을 사용합니다."
      ],
      "source": "생성형3.pdf 3쪽",
      "sourceLocations": [
        {
          "file": "생성형3.pdf",
          "pages": [
            3
          ]
        }
      ]
    },
    {
      "id": "CHAT-W14-18",
      "type": "mc",
      "q": "Q18. 사내 문서에서 관련 부분을 먼저 찾은 뒤 로컬 LLM으로 답변하는 구성을 실습하려 한다. 강의가 연결한 모델 조합은?",
      "c": [
        "이미지 생성 모델로 문서의 임베딩을 대신한다.",
        "임베딩 모델로 문서 검색을 하고 LLM으로 답변을 생성한다.",
        "음성 합성 모델로 문서를 검색하고 답변 본문도 작성한다.",
        "양자화 도구만으로 문서를 검색하고 자연어 답변까지 생성한다."
      ],
      "a": 1,
      "ex": [
        "그림을 생성하는 모델은 강의에서 문서 검색용 구성으로 제시하지 않습니다.",
        "강의는 문서 검색용 RAG 예시로 LLM과 임베딩 모델의 조합을 제시합니다.",
        "음성 합성은 음성 AI의 용도이며 문서 검색의 역할과 다릅니다.",
        "양자화는 모델 수치 정밀도에 관한 기법입니다."
      ],
      "source": "생성형3.pdf 5, 6, 8쪽",
      "sourceLocations": [
        {
          "file": "생성형3.pdf",
          "pages": [
            5,
            6,
            8
          ]
        }
      ]
    },
    {
      "id": "CHAT-W14-19",
      "type": "mc",
      "q": "Q19. 모델 A와 B가 모두 14B 규모다. 강의 내용으로부터 판단할 수 있는 것은?",
      "c": [
        "각각 약 14억 개 규모이므로 품질도 항상 동일하다.",
        "14B는 모델마다 예약된 VRAM이 14GB라는 뜻이다.",
        "각각 약 140억 개 규모이며, 품질은 구조·학습 데이터·추론 기법 등을 함께 비교해야 한다.",
        "둘 다 14B이면 학습 데이터와 모델 구조가 같다고 볼 수 있다."
      ],
      "a": 2,
      "ex": [
        "14B는 약 140억 개이며 동일한 수가 동일한 품질을 뜻하지 않습니다.",
        "14B는 파라미터 수의 단위이며 VRAM 사용량은 정밀도 등에 따라 달라집니다.",
        "B는 10억 단위이며 같은 파라미터 수가 같은 성능을 보장하지 않습니다.",
        "파라미터 규모만으로 학습 데이터나 구조를 판별할 수 없습니다."
      ],
      "source": "생성형2.pdf 3쪽 / 생성형3.pdf 7, 9쪽",
      "sourceLocations": [
        {
          "file": "생성형2.pdf",
          "pages": [
            3
          ]
        },
        {
          "file": "생성형3.pdf",
          "pages": [
            7,
            9
          ]
        }
      ]
    },
    {
      "id": "CHAT-W14-20",
      "type": "mc",
      "q": "Q20. 가중치 개수가 같고 부가 데이터는 무시할 때, 16비트 가중치를 4비트로 바꾸면 이론적으로 가중치 용량은 어떻게 되는가?",
      "c": [
        "기존의 1/4 수준이다.",
        "기존의 1/2 수준이다.",
        "기존의 1/16 수준이다.",
        "기존과 같다."
      ],
      "a": 0,
      "ex": [
        "가중치 하나당 필요한 비트 수의 비율은 4/16입니다.",
        "16비트를 절반으로 줄인 경우에는 8비트입니다.",
        "1/16은 가중치당 1비트인 경우의 비율입니다.",
        "같은 개수의 가중치를 더 적은 비트로 표현하므로 가중치 용량이 줄어듭니다."
      ],
      "source": "생성형3.pdf 10쪽",
      "sourceLocations": [
        {
          "file": "생성형3.pdf",
          "pages": [
            10
          ]
        }
      ]
    },
    {
      "id": "CHAT-W14-21",
      "type": "mc",
      "q": "Q21. 양자화한 모델 파일은 VRAM보다 작지만, 문맥을 길게 설정하면 로컬 추론에 필요한 VRAM이 부족해진다. 강의에 따른 설명은?",
      "c": [
        "문맥이 길어지면 모델의 학습 파라미터 수가 자동으로 늘어난다.",
        "가중치 외에도 문맥 길이에 영향을 받는 KV 캐시와 런타임 버퍼가 필요하다.",
        "모델 파일이 들어가면 문맥 길이에 관계없이 전체 추론 메모리도 항상 들어간다.",
        "4비트 가중치를 선택하면 KV 캐시와 계산 버퍼가 사라진다."
      ],
      "a": 1,
      "ex": [
        "문맥이 길어질 때 영향을 받는 대표 항목은 KV 캐시이며 파라미터 수가 바뀌는 것은 아닙니다.",
        "파일 크기에 포함되지 않는 추론 중 메모리도 고려해야 합니다.",
        "가중치 파일의 크기는 실제 추론 중의 총 메모리와 다릅니다.",
        "가중치 양자화 자체가 캐시와 계산 버퍼를 제거하지 않습니다."
      ],
      "source": "생성형3.pdf 10, 11, 14쪽",
      "sourceLocations": [
        {
          "file": "생성형3.pdf",
          "pages": [
            10,
            11,
            14
          ]
        }
      ]
    },
    {
      "id": "CHAT-W14-22",
      "type": "mc",
      "q": "Q22. 강의 예시의 RTX 5080 16GB와 RTX 4090 24GB 중, 같은 설정의 모델을 GPU에 올리려면 16GB를 넘고 24GB 이내의 VRAM이 필요하다. 어떤 판단이 맞는가?",
      "c": [
        "신형 카드인 RTX 5080이므로 16GB여도 용량 조건을 자동으로 만족한다.",
        "두 카드 모두 충분하다. 모델 적재는 GPU 연산 성능만으로 결정된다.",
        "24GB 카드에 적재되면 문맥을 무한히 늘려도 된다.",
        "24GB 카드가 용량 조건을 충족하며, 추론 속도는 별도의 요소를 비교해야 한다."
      ],
      "a": 3,
      "ex": [
        "제품 세대가 실제 VRAM 용량을 늘려 주지는 않습니다.",
        "가정한 설정에서는 먼저 VRAM 용량이 충족되어야 합니다.",
        "문맥을 늘리면 캐시 메모리가 증가하므로 다시 제약이 생길 수 있습니다.",
        "모델 적재 여부의 용량 조건과 실제 생성 속도를 구분해야 합니다."
      ],
      "source": "생성형3.pdf 11, 12쪽",
      "sourceLocations": [
        {
          "file": "생성형3.pdf",
          "pages": [
            11,
            12
          ]
        }
      ]
    },
    {
      "id": "CHAT-W14-23",
      "type": "mc",
      "q": "Q23. Q4 Dense 모델 실행 가능성 표에서 RTX 4090 24GB와 RTX 5090 32GB가 32B 모델에 대해 각각 어떻게 표시되는가?",
      "c": [
        "4090은 비교적 여유(●), 5090은 조건부(△)",
        "둘 다 비교적 여유(●)",
        "4090은 조건부(△), 5090은 비교적 여유(●)",
        "둘 다 GPU 단독 적재 곤란(—)"
      ],
      "a": 2,
      "ex": [
        "표에서 두 카드의 표시가 반대입니다.",
        "4090의 32B 실행은 문맥 등에 따라 조건부입니다.",
        "32B 열은 4090에 △, 5090에 ●를 표시합니다.",
        "32B는 해당 두 행에서 △와 ●로 표시됩니다."
      ],
      "source": "생성형3.pdf 19, 20, 21쪽",
      "sourceLocations": [
        {
          "file": "생성형3.pdf",
          "pages": [
            19,
            20,
            21
          ]
        }
      ]
    }
  ],
  "AIoT": [
    {
      "id": 1,
      "type": "mc",
      "q": "(핵심) Q01. 강의자료의 사물인터넷 아키텍처에서 아래 계층에서 위 계층으로 올라가는 순서를 올바르게 나열한 것은?\n(서비스·플랫폼·네트워크·디바이스의 4계층을 기준으로 한다.)",
      "c": [
        "네트워크 → 디바이스 → 서비스 → 플랫폼",
        "디바이스 → 네트워크 → 플랫폼 → 서비스",
        "서비스 → 네트워크 → 디바이스 → 플랫폼",
        "디바이스 → 플랫폼 → 네트워크 → 서비스"
      ],
      "a": 1,
      "ex": [
        "디바이스와 네트워크, 플랫폼과 서비스의 위치가 모두 뒤바뀌었습니다.",
        "센서·액추에이터가 있는 디바이스 위에 네트워크, 공통 플랫폼, 응용 서비스가 배치됩니다. 보안은 한 계층에만 한정된 항목이 아니라 여러 계층에 걸쳐 고려됩니다.",
        "서비스는 도식의 상위 응용 계층이며 디바이스가 최하위에 놓입니다.",
        "강의 도식에서는 디바이스와 플랫폼 사이에 네트워크가 위치합니다."
      ],
      "source": "1주차+２회+-AIOT기초-강의자료.pptx / 슬라이드 4",
      "topic": "IoT·DHT11",
      "format": "개념",
      "title": "IoT 계층 구조",
      "sourceLocations": [
        {
          "file": "1주차+２회+-AIOT기초-강의자료.pptx",
          "slides": [
            4
          ]
        }
      ]
    },
    {
      "id": 2,
      "type": "mc",
      "q": "(핵심) Q02. DHT11을 초기화한 뒤 습도와 섭씨 온도를 읽으려 한다. (A)~(C)에 순서대로 들어갈 것은?\n\n#include <DHT.h>\nDHT dht(7, DHT11);\n\nvoid setup() {\n  dht.(A)();\n}\nvoid loop() {\n  delay(2000);\n  float h = dht.(B)();\n  float t = dht.(C)();\n}",
      "c": [
        "init / readHumidity / readTemperature",
        "begin / readTemperature / readHumidity",
        "begin / analogRead / digitalRead",
        "begin / readHumidity / readTemperature"
      ],
      "a": 3,
      "ex": [
        "제시한 DHT 객체의 초기화 함수는 init()이 아니라 begin()입니다.",
        "온도와 습도를 읽는 함수의 순서가 바뀌었습니다.",
        "이 예제의 DHT 객체는 readHumidity(), readTemperature()를 사용합니다. Arduino의 일반 입출력 함수를 DHT 멤버처럼 호출하지 않습니다.",
        "begin()으로 초기화하고 readHumidity()로 습도, readTemperature()로 섭씨 온도를 읽습니다. 예제는 2,000ms 간격을 두며 setup()은 초기화, loop()는 반복 측정을 담당합니다."
      ],
      "source": "1주차+３회+-AIOT기초-강의자료.pptx / 슬라이드 6, 7",
      "topic": "IoT·DHT11",
      "format": "코드 빈칸",
      "title": "DHT11 초기화와 온습도 읽기",
      "sourceLocations": [
        {
          "file": "1주차+３회+-AIOT기초-강의자료.pptx",
          "slides": [
            6,
            7
          ]
        }
      ],
      "codeQuestion": true
    },
    {
      "id": 3,
      "type": "mc",
      "q": "(핵심) Q03. 온도와 습도 중 하나라도 읽기에 실패하면 현재 loop() 실행을 끝내고 싶다. (A), (B)에 들어갈 것은?\n\nfloat h = dht.readHumidity();\nfloat t = dht.readTemperature();\nif ((A)(h) || (A)(t)) {\n  Serial.println(\"Sensor error\");\n  (B);\n}\n// 이 아래에서 정상 측정값을 이용한다.",
      "c": [
        "isnan / return",
        "isnan / break",
        "isfinite / return",
        "isnan / continue"
      ],
      "a": 0,
      "ex": [
        "isnan()은 값이 NaN인지 검사합니다. ||로 연결하면 하나라도 NaN일 때 return으로 이번 loop()를 빠져나옵니다. NaN 여부는 int로 변환하기 전의 float 값에서 확인해야 합니다.",
        "break는 반복문 또는 switch를 빠져나가는 문장입니다. 제시된 if 안에는 break가 빠져나갈 반복문이나 switch가 없습니다.",
        "isfinite는 정상적인 유한값일 때 참입니다. 읽기 실패를 검사하려는 이 조건과 반대 방향입니다.",
        "continue는 for·while 등의 다음 반복으로 이동하는 문장입니다. loop라는 함수 이름 자체가 반복문을 뜻하지는 않습니다."
      ],
      "source": "1주차+３회+-AIOT기초-강의자료.pptx / 슬라이드 6, 7; 2주차+3회+-AIOT기초-강의자료.pptx / 슬라이드 6; 보충 확인: Adafruit DHT 공식 구현의 NaN 반환 확인",
      "topic": "IoT·DHT11",
      "format": "코드 빈칸",
      "title": "NaN 예외 처리",
      "sourceLocations": [
        {
          "file": "1주차+３회+-AIOT기초-강의자료.pptx",
          "slides": [
            6,
            7
          ]
        },
        {
          "file": "2주차+3회+-AIOT기초-강의자료.pptx",
          "slides": [
            6
          ]
        }
      ],
      "codeQuestion": true
    },
    {
      "id": 4,
      "type": "mc",
      "q": "(핵심) Q04. LCD 1602에 I2C 컨버터를 사용했을 때의 배선과 통신 설명으로 옳은 것은?",
      "c": [
        "SDA와 SCL은 각각 8비트를 동시에 보내는 병렬 데이터선이다.",
        "SDA와 SCL은 모두 전원선이며 실제 데이터는 GND 한 선으로 전송한다.",
        "SDA는 데이터선, SCL은 클럭선이며 전원·GND 외에 신호선 2개로 통신한다.",
        "SDA는 클럭선, SCL은 데이터선이며 전원·GND 외에 신호선 2개로 통신한다."
      ],
      "a": 2,
      "ex": [
        "I2C는 직렬 통신이며 비트를 순차적으로 전송합니다.",
        "SDA와 SCL은 신호선입니다. GND는 신호 전압의 기준이지 별도의 데이터선이 아닙니다.",
        "I2C는 SDA와 SCL을 사용하는 동기식 직렬 통신입니다. LCD 모듈을 연결할 때는 이 두 신호선 외에 VCC와 GND도 필요하므로 보통 총 4선을 연결합니다.",
        "SDA와 SCL의 역할이 뒤바뀌었습니다."
      ],
      "source": "2주차+1회+-AIOT기초-강의자료.pptx / 슬라이드 3, 5; 2주차+2회+-AIOT기초-강의자료.pptx / 슬라이드 2",
      "topic": "I2C·LCD 기본",
      "format": "개념",
      "title": "SDA와 SCL",
      "sourceLocations": [
        {
          "file": "2주차+1회+-AIOT기초-강의자료.pptx",
          "slides": [
            3,
            5
          ]
        },
        {
          "file": "2주차+2회+-AIOT기초-강의자료.pptx",
          "slides": [
            2
          ]
        }
      ]
    },
    {
      "id": 5,
      "type": "mc",
      "q": "(핵심) Q05. 강의의 Arduino UNO R3와 MEGA 2560에서 I2C 신호선을 올바르게 연결한 것은?\n(각 쌍의 순서는 SDA, SCL이다.)",
      "c": [
        "UNO: A5, A4 / MEGA: D21, D20",
        "UNO: A4, A5 / MEGA: D20, D21",
        "UNO: A0, A1 / MEGA: D20, D21",
        "UNO: A4, A5 / MEGA: D0, D1"
      ],
      "a": 1,
      "ex": [
        "두 보드 모두 SDA와 SCL의 순서가 뒤바뀌었습니다.",
        "UNO에서는 SDA=A4, SCL=A5이며 MEGA 2560에서는 SDA=D20, SCL=D21입니다. 보드 종류에 따라 핀 배치가 달라집니다.",
        "MEGA 연결은 맞지만 UNO의 I2C 핀은 A4와 A5입니다.",
        "UNO 연결은 맞지만 MEGA의 해당 I2C 핀은 D20과 D21입니다."
      ],
      "source": "2주차+3회+-AIOT기초-강의자료.pptx / 슬라이드 2",
      "topic": "I2C·LCD 기본",
      "format": "개념",
      "title": "보드별 I2C 핀",
      "sourceLocations": [
        {
          "file": "2주차+3회+-AIOT기초-강의자료.pptx",
          "slides": [
            2
          ]
        }
      ]
    },
    {
      "id": 6,
      "type": "mc",
      "q": "(핵심) Q06. LCD 예제의 주소 리터럴 0x27과 같은 값을 나타내는 조합은?\n(각 항목의 순서는 10진수 / 2진수 리터럴 / 8진수 리터럴이다.)",
      "c": [
        "47 / 0b00101111 / 057",
        "27 / 0b00011011 / 033",
        "32 / 0b00100000 / 040",
        "39 / 0b00100111 / 047"
      ],
      "a": 3,
      "ex": [
        "이 조합은 0x2F에 해당합니다. 047이라는 8진수 표기를 10진수 47로 읽으면 안 됩니다.",
        "이 조합은 10진수 27이며 16진수로는 0x1B입니다.",
        "이 조합은 0x20에 해당하며 0x27보다 7 작습니다.",
        "0x27은 2×16+7=39입니다. 이 값은 2진수 00100111, 8진수 47이며 C/C++의 8진수 리터럴은 앞에 0을 붙인 047입니다."
      ],
      "source": "2주차+2회+-AIOT기초-강의자료.pptx / 슬라이드 5, 6",
      "topic": "I2C·LCD 기본",
      "format": "계산",
      "title": "주소와 진법 변환",
      "sourceLocations": [
        {
          "file": "2주차+2회+-AIOT기초-강의자료.pptx",
          "slides": [
            5,
            6
          ]
        }
      ]
    },
    {
      "id": 7,
      "type": "mc",
      "q": "(핵심) Q07. 강의에서 다룬 7비트 주소 방식의 I2C 통신에 대한 설명으로 옳은 것은?",
      "c": [
        "장치 주소 7비트와 R/W 비트 1비트를 구분하며, 수신 측은 9번째 클럭에서 SDA를 LOW로 내려 ACK를 보낼 수 있다.",
        "동일 버스의 장치는 모두 같은 주소를 사용해야 개별 선택이 가능하다.",
        "장치 주소 8비트만 전송하고 읽기/쓰기 구분 비트는 사용하지 않는다.",
        "ACK는 정상 수신을 알리기 위해 수신 측이 SDA를 HIGH로 유지하는 응답이다."
      ],
      "a": 0,
      "ex": [
        "7비트 장치 주소와 1비트 읽기/쓰기 구분이 주소 전송 바이트를 구성합니다. 8비트를 전송한 뒤의 ACK는 수신 측이 SDA를 LOW로 만들어 응답하는 방식입니다.",
        "기본적으로 서로 다른 장치는 주소로 구분합니다. 같은 버스에서 주소가 충돌하면 개별 선택이 어려워집니다.",
        "문제에서 지정한 7비트 주소 방식은 주소 7비트와 R/W 1비트를 구분합니다.",
        "LOW가 ACK이며 HIGH로 유지되는 응답은 NACK입니다. NACK는 읽기 종료를 알리는 상황에도 쓰이므로 항상 고장만을 뜻하지는 않습니다."
      ],
      "source": "2주차+2회+-AIOT기초-강의자료.pptx / 슬라이드 2, 5",
      "topic": "I2C·LCD 기본",
      "format": "개념",
      "title": "7비트 주소와 ACK",
      "sourceLocations": [
        {
          "file": "2주차+2회+-AIOT기초-강의자료.pptx",
          "slides": [
            2,
            5
          ]
        }
      ]
    },
    {
      "id": 8,
      "type": "mc",
      "q": "(핵심) Q08. 다음 선언의 매개변수를 올바르게 설명한 것은?\n\nLiquidCrystal_I2C lcd(0x27, 16, 2);",
      "c": [
        "0x27은 시리얼 보레이트, 16은 온도, 2는 습도이다.",
        "0x27은 전압, 16은 데이터 비트 수, 2는 신호선 수이다.",
        "0x27은 장치 주소, 16은 열 수, 2는 행 수이다.",
        "0x27은 장치 주소, 16은 행 수, 2는 열 수이다."
      ],
      "a": 2,
      "ex": [
        "이 선언은 디스플레이 객체의 주소와 크기를 설정합니다. 센서 측정값이나 시리얼 속도와는 무관합니다.",
        "생성자의 세 값은 주소, 열 수, 행 수이며 전압이나 데이터 비트 수가 아닙니다.",
        "가로 16칸, 세로 2줄의 문자형 LCD를 지정하므로 한 화면의 문자 칸은 32개입니다. 0x27은 이 예제의 주소이며 모든 LCD의 고정 주소는 아닙니다.",
        "열과 행의 순서가 뒤바뀌었습니다."
      ],
      "source": "2주차+1회+-AIOT기초-강의자료.pptx / 슬라이드 3; 2주차+3회+-AIOT기초-강의자료.pptx / 슬라이드 5",
      "topic": "I2C·LCD 기본",
      "format": "개념",
      "title": "LCD 1602 생성자",
      "sourceLocations": [
        {
          "file": "2주차+1회+-AIOT기초-강의자료.pptx",
          "slides": [
            3
          ]
        },
        {
          "file": "2주차+3회+-AIOT기초-강의자료.pptx",
          "slides": [
            5
          ]
        }
      ]
    },
    {
      "id": 9,
      "type": "mc",
      "q": "(핵심) Q09. LCD의 두 번째 줄 맨 왼쪽부터 Humidity를 출력하려 한다. (A)~(C)에 순서대로 들어갈 것은?\n\nlcd.setCursor((A), (B));\nlcd.(C)(\"Humidity\");",
      "c": [
        "0 / 1 / clear",
        "0 / 1 / print",
        "1 / 0 / print",
        "0 / 2 / print"
      ],
      "a": 1,
      "ex": [
        "clear()는 화면 내용을 지우는 함수이며 문자열을 출력하는 함수가 아닙니다.",
        "setCursor의 순서는 열, 행이며 둘 다 0부터 시작합니다. 두 번째 줄 맨 왼쪽은 (0, 1)이고 문자열은 print()로 출력합니다.",
        "(1, 0)은 첫 번째 줄의 두 번째 칸입니다.",
        "2행 LCD의 유효한 행 인덱스는 0과 1입니다."
      ],
      "source": "2주차+3회+-AIOT기초-강의자료.pptx / 슬라이드 3, 5",
      "topic": "I2C·LCD 기본",
      "format": "코드 빈칸",
      "title": "LCD 커서와 문자열 출력",
      "sourceLocations": [
        {
          "file": "2주차+3회+-AIOT기초-강의자료.pptx",
          "slides": [
            3,
            5
          ]
        }
      ],
      "codeQuestion": true
    },
    {
      "id": 10,
      "type": "mc",
      "q": "(핵심) Q10. LCD 제어 함수와 동작을 연결한 것 중 잘못된 것은?",
      "c": [
        "lcd.blink() → 커서 위치에 깜빡임 표시를 활성화한다.",
        "lcd.clear() → LCD 화면의 문자 내용을 지운다.",
        "lcd.noBacklight() → 백라이트를 끈다.",
        "lcd.noDisplay() → 저장된 문자 내용을 모두 삭제한다."
      ],
      "a": 3,
      "ex": [
        "올바른 연결입니다. noBlink()는 커서 깜빡임을 끕니다.",
        "올바른 연결입니다. clear()와 일시적으로 표시를 숨기는 noDisplay()를 구분해야 합니다.",
        "올바른 연결입니다. 백라이트 제어는 문자 데이터 삭제와는 다른 동작입니다.",
        "잘못된 연결입니다. noDisplay()는 표시를 숨기며 display()로 다시 보이게 할 수 있습니다. 화면의 문자 내용을 지우려면 clear()를 사용합니다."
      ],
      "source": "2주차+3회+-AIOT기초-강의자료.pptx / 슬라이드 3; 3주차+2회+-AIOT기초-강의자료.pptx / 슬라이드 3",
      "topic": "I2C·LCD 기본",
      "format": "개념",
      "title": "LCD 제어 함수 구분",
      "sourceLocations": [
        {
          "file": "2주차+3회+-AIOT기초-강의자료.pptx",
          "slides": [
            3
          ]
        },
        {
          "file": "3주차+2회+-AIOT기초-강의자료.pptx",
          "slides": [
            3
          ]
        }
      ]
    },
    {
      "id": 11,
      "type": "mc",
      "q": "(핵심) Q11. 센서 입력을 계속 확인하면서 LED도 일정 간격으로 깜빡이게 하려 한다. 긴 delay() 대신 millis()로 경과 시간을 검사하는 주된 이유는?",
      "c": [
        "대기 시간 동안에도 loop()의 다른 코드를 실행할 기회를 주기 위해서이다.",
        "millis()를 호출하면 별도의 CPU가 자동으로 하나 생성되기 때문이다.",
        "millis()는 시간을 초 단위 문자열로 반환하므로 숫자 연산이 필요 없기 때문이다.",
        "delay()를 사용하면 보드의 전원 공급 자체가 중단되기 때문이다."
      ],
      "a": 0,
      "ex": [
        "millis() 값을 비교하는 방식은 긴 delay()로 흐름을 멈추지 않고 다른 작업을 번갈아 처리하게 합니다. 다만 pulseIn() 같은 대기 함수가 남아 있다면 전체 프로그램이 완전히 비차단식이라고 단정할 수는 없습니다.",
        "millis()는 경과 시간을 알려 주는 함수이며 CPU나 실행 스레드를 생성하지 않습니다.",
        "millis()는 밀리초 단위의 정수값을 반환하며 차이를 계산해 주기를 검사합니다.",
        "delay()는 일반적인 프로그램 흐름을 잠시 대기시키는 함수이지 전원 차단 명령이 아닙니다."
      ],
      "source": "3주차+1회+-AIOT기초-강의자료.pptx / 슬라이드 3, 4, 7; 6주차+1회+-AIOT기초-강의자료.pptx / 슬라이드 3",
      "topic": "시간·ADC·사용자 문자",
      "format": "개념",
      "title": "delay와 millis",
      "sourceLocations": [
        {
          "file": "3주차+1회+-AIOT기초-강의자료.pptx",
          "slides": [
            3,
            4,
            7
          ]
        },
        {
          "file": "6주차+1회+-AIOT기초-강의자료.pptx",
          "slides": [
            3
          ]
        }
      ]
    },
    {
      "id": 12,
      "type": "mc",
      "q": "(핵심) Q12. Arduino UNO R3에서 1초마다 LED 상태를 반전하려 한다. (A)~(C)에 순서대로 들어갈 것은?\n\n(A) previous = 0;\nbool ledState = false;\n\nvoid loop() {\n  unsigned long now = millis();\n  if ((B) >= 1000UL) {\n    previous = (C);\n    ledState = !ledState;\n    digitalWrite(13, ledState);\n  }\n}\n// setup()에서 13번 핀을 OUTPUT으로 설정했다고 가정한다.",
      "c": [
        "int / now - previous / now",
        "unsigned long / now + previous / now",
        "unsigned long / now - previous / now",
        "unsigned long / now - previous / 0"
      ],
      "a": 2,
      "ex": [
        "UNO R3의 int는 이 용도의 누적 밀리초를 저장하기에 범위가 작습니다. unsigned long으로 두어야 합니다.",
        "두 시각을 더하면 경과 시간이 되지 않습니다.",
        "millis()의 반환형에 맞는 unsigned long을 사용하고 현재 시각에서 이전 시각을 뺍니다. 실행 후 기준 시각을 now로 갱신해야 다음 1초를 셀 수 있습니다.",
        "기준 시각을 계속 0으로 되돌리면 최초 1초 이후 조건이 계속 참이 되어 목표 주기로 동작하지 않습니다."
      ],
      "source": "3주차+1회+-AIOT기초-강의자료.pptx / 슬라이드 3, 4, 5, 6",
      "topic": "시간·ADC·사용자 문자",
      "format": "코드 빈칸",
      "title": "millis 주기 제어 코드",
      "sourceLocations": [
        {
          "file": "3주차+1회+-AIOT기초-강의자료.pptx",
          "slides": [
            3,
            4,
            5,
            6
          ]
        }
      ],
      "codeQuestion": true
    },
    {
      "id": 13,
      "type": "mc",
      "q": "(핵심) Q13. 5V 기준의 기본 설정을 사용하는 Arduino UNO R3에서 가변저항의 양 끝을 5V·GND, 가운데 단자를 A0에 연결했다. analogRead(A0)의 설명으로 옳은 것은?",
      "c": [
        "입력 전압을 변환하지 않고 HIGH 또는 LOW만 반환한다.",
        "가운데 단자의 전압을 10비트 ADC로 읽어 0~1023의 정수로 나타낸다.",
        "가운데 단자에 0~255의 PWM 신호를 출력한다.",
        "항상 0.0~5.0의 실수 전압을 직접 반환한다."
      ],
      "a": 1,
      "ex": [
        "HIGH/LOW는 디지털 입력 판독과 관련되며 analogRead는 여러 단계의 정수를 반환합니다.",
        "가변저항은 회전 위치에 따라 중간 단자의 전압을 바꾸고 ADC는 그 전압을 1,024단계로 수치화합니다. 핀 번호와 ADC 해상도는 보드·설정 조건을 함께 확인해야 합니다.",
        "analogRead는 입력 함수입니다. 0~255 PWM 출력은 이 보드의 analogWrite 사용 범위와 관련됩니다.",
        "반환값은 ADC 정수값입니다. 전압으로 표시하려면 기준 전압과 해상도를 이용한 별도 환산이 필요합니다."
      ],
      "source": "3주차+2회+-AIOT기초-강의자료.pptx / 슬라이드 7, 8; 4주차+1회+-AIOT기초-강의자료.pptx / 슬라이드 2, 3",
      "topic": "시간·ADC·사용자 문자",
      "format": "개념",
      "title": "가변저항과 ADC",
      "sourceLocations": [
        {
          "file": "3주차+2회+-AIOT기초-강의자료.pptx",
          "slides": [
            7,
            8
          ]
        },
        {
          "file": "4주차+1회+-AIOT기초-강의자료.pptx",
          "slides": [
            2,
            3
          ]
        }
      ]
    },
    {
      "id": 14,
      "type": "mc",
      "q": "(핵심) Q14. 다음 조건문에서 val이 각각 500, 501일 때 선택되는 색을 순서대로 고른 것은?\n\nif (val <= 250) {\n  // 파랑\n} else if (val > 250 && val <= 500) {\n  // 초록\n} else {\n  // 빨강\n}",
      "c": [
        "빨강 / 빨강",
        "초록 / 초록",
        "파랑 / 초록",
        "초록 / 빨강"
      ],
      "a": 3,
      "ex": [
        "500은 초록 구간의 상한에 포함됩니다. <와 <=를 구별해야 합니다.",
        "501은 500 이하가 아니므로 초록 조건을 만족하지 않습니다.",
        "파랑은 250 이하입니다. 두 값 모두 파랑 구간이 아니며 501은 빨강입니다.",
        "500은 두 번째 조건의 <= 500에 포함되므로 초록입니다. 501은 앞의 두 조건을 모두 벗어나 빨강입니다."
      ],
      "source": "3주차+2회+-AIOT기초-강의자료.pptx / 슬라이드 8",
      "topic": "시간·ADC·사용자 문자",
      "format": "코드 해석",
      "title": "조건문 경계값 해석",
      "sourceLocations": [
        {
          "file": "3주차+2회+-AIOT기초-강의자료.pptx",
          "slides": [
            8
          ]
        }
      ],
      "codeQuestion": true
    },
    {
      "id": 15,
      "type": "mc",
      "q": "(핵심) Q15. HD44780 계열 문자 LCD의 메모리 역할을 순서대로 올바르게 연결한 것은?\n(A) 화면에 놓을 문자 데이터\n(B) 기본 내장 글꼴 데이터\n(C) 사용자가 만든 글꼴 데이터",
      "c": [
        "DDRAM / CGROM / CGRAM",
        "CGROM / DDRAM / CGRAM",
        "DDRAM / CGRAM / CGROM",
        "CGRAM / CGROM / DDRAM"
      ],
      "a": 0,
      "ex": [
        "DDRAM은 표시할 문자 데이터, CGROM은 기본 내장 글꼴, CGRAM은 사용자 정의 글꼴을 맡습니다.",
        "CGROM은 기본 글꼴 저장소이고 DDRAM이 표시할 문자 데이터를 저장합니다.",
        "기본 내장 글꼴은 CGROM이며 사용자가 등록하는 글꼴은 CGRAM입니다.",
        "기본 글꼴을 제외한 표시 데이터와 사용자 정의 글꼴의 역할이 서로 바뀌었습니다."
      ],
      "source": "3주차+3회+-AIOT기초-강의자료.pptx / 슬라이드 2, 3",
      "topic": "시간·ADC·사용자 문자",
      "format": "개념",
      "title": "LCD 메모리 역할",
      "sourceLocations": [
        {
          "file": "3주차+3회+-AIOT기초-강의자료.pptx",
          "slides": [
            2,
            3
          ]
        }
      ]
    },
    {
      "id": 16,
      "type": "mc",
      "q": "(핵심) Q16. 5×8 문자 모드를 사용하는 강의의 LCD 1602에서 사용자 정의 문자를 사용할 때 옳은 설명은?",
      "c": [
        "CGRAM에는 16×2=32종의 사용자 글꼴을 동시에 등록할 수 있다.",
        "CGRAM에 한 번 등록한 문자는 전원이 꺼져도 영구 보존된다.",
        "CGRAM에는 최대 8종을 동시에 등록하며, 전원이 꺼지면 다시 등록해야 한다.",
        "기본 문자 A 하나를 출력할 때마다 CGROM의 내용을 지워야 한다."
      ],
      "a": 2,
      "ex": [
        "화면의 문자 칸 수 32개와 사용자 글꼴의 종류 수 8개는 다른 개념입니다.",
        "CGRAM은 휘발성 메모리입니다. 영구 내장 글꼴을 갖는 CGROM과 구별해야 합니다.",
        "각 문자는 5×8 픽셀로 표현하며 CGRAM의 문자 슬롯 0~7을 사용합니다. CGRAM은 휘발성이므로 시작할 때 사용자 문자를 다시 등록합니다.",
        "기본 문자를 표시하는 것과 내장 글꼴 ROM을 수정하는 것은 다릅니다. 일반 출력에서 CGROM을 지우지 않습니다."
      ],
      "source": "3주차+3회+-AIOT기초-강의자료.pptx / 슬라이드 3, 4",
      "topic": "시간·ADC·사용자 문자",
      "format": "개념",
      "title": "CGRAM 제약",
      "sourceLocations": [
        {
          "file": "3주차+3회+-AIOT기초-강의자료.pptx",
          "slides": [
            3,
            4
          ]
        }
      ]
    },
    {
      "id": 17,
      "type": "mc",
      "q": "(핵심) Q17. degreeChar 배열에 정의한 사용자 문자를 0번 슬롯에 등록하고 출력하려 한다. (A), (B)에 들어갈 것은?\n\nbyte degreeChar[8] = {\n  0b00110, 0b01001, 0b01001, 0b00110,\n  0b00000, 0b00000, 0b00000, 0b00000\n};\n\n// lcd.init()을 실행한 상태이다.\nlcd.(A)(0, degreeChar);\nlcd.setCursor(0, 0);\nlcd.(B)(byte(0));",
      "c": [
        "setCursor / write",
        "createChar / write",
        "createChar / print",
        "write / createChar"
      ],
      "a": 1,
      "ex": [
        "setCursor는 커서 좌표를 설정하며 사용자 글꼴 배열을 등록하지 않습니다.",
        "createChar(슬롯, 배열)로 CGRAM에 글꼴을 등록하고 write(byte(0))로 문자 코드 0을 보냅니다. print(0)은 숫자 0을 문자로 표시하는 동작과 혼동하지 않아야 합니다.",
        "등록은 맞지만 이 문제는 숫자 0의 출력이 아닌 0번 사용자 문자 코드 전송을 원합니다.",
        "글꼴 등록 함수와 문자 코드 출력 함수가 뒤바뀌었습니다."
      ],
      "source": "3주차+3회+-AIOT기초-강의자료.pptx / 슬라이드 4, 5",
      "topic": "시간·ADC·사용자 문자",
      "format": "코드 빈칸",
      "title": "사용자 문자 등록과 출력",
      "sourceLocations": [
        {
          "file": "3주차+3회+-AIOT기초-강의자료.pptx",
          "slides": [
            4,
            5
          ]
        }
      ],
      "codeQuestion": true
    },
    {
      "id": 18,
      "type": "mc",
      "q": "(핵심) Q18. 아래 코드에서 bars, limited의 값을 순서대로 고른 것은?\n\nlong bars = map(70, 0, 100, 0, 10);\nlong limited = constrain(18, 0, 14);",
      "c": [
        "7 / 18",
        "70 / 14",
        "10 / 0",
        "7 / 14"
      ],
      "a": 3,
      "ex": [
        "map의 결과는 맞지만 constrain이 상한을 초과한 18을 14로 제한합니다.",
        "map은 입력값을 그대로 반환하지 않고 목표 범위로 비례 변환합니다.",
        "map은 70을 무조건 최대값 10으로 바꾸지 않습니다. constrain도 상한 초과값을 하한 0으로 바꾸지 않습니다.",
        "70은 0~100 범위의 70%이므로 0~10으로 매핑하면 7입니다. constrain은 지정한 범위를 벗어난 값을 제한하므로 18은 상한 14가 됩니다. map 자체가 범위를 제한해 주는 것은 아닙니다."
      ],
      "source": "3주차+3회+-AIOT기초-강의자료.pptx / 슬라이드 10; 5주차+3회+-AIOT기초-강의자료.pptx / 슬라이드 10; 6주차+1회+-AIOT기초-강의자료.pptx / 슬라이드 4; 보충 확인: ArduinoCore-avr WMath.cpp 및 Arduino.h",
      "topic": "시간·ADC·사용자 문자",
      "format": "계산",
      "title": "map과 constrain 계산",
      "sourceLocations": [
        {
          "file": "3주차+3회+-AIOT기초-강의자료.pptx",
          "slides": [
            10
          ]
        },
        {
          "file": "5주차+3회+-AIOT기초-강의자료.pptx",
          "slides": [
            10
          ]
        },
        {
          "file": "6주차+1회+-AIOT기초-강의자료.pptx",
          "slides": [
            4
          ]
        }
      ],
      "codeQuestion": true
    },
    {
      "id": 19,
      "type": "mc",
      "q": "(핵심) Q19. 강의에서 사용하는 위치 제어형 서보모터(SG90)의 대표적인 용도로 가장 알맞은 것은?",
      "c": [
        "센서나 가변저항의 값에 따라 목표 각도로 이동시키고 그 위치를 제어한다.",
        "한 번의 회전 명령으로 항상 무한히 한 방향 회전하며 위치를 제어하지 않는다.",
        "입력 전압을 측정하여 주변 밝기를 직접 반환한다.",
        "외부 물체까지 초음파를 보내 왕복 시간을 반환한다."
      ],
      "a": 0,
      "ex": [
        "위치 제어형 서보는 목표 각도 제어에 적합합니다. 강의의 0~180도 위치 제어 실습과 연결되며 연속 회전형 서보와 구분해야 합니다.",
        "강의의 위치 제어형 서보와 연속 회전형 구동 장치를 혼동한 설명입니다.",
        "주변 밝기 측정은 조도 센서의 역할이며 서보모터는 구동 장치입니다.",
        "이 설명은 초음파 거리 센서의 측정 동작입니다."
      ],
      "source": "4주차+1회+-AIOT기초-강의자료.pptx / 슬라이드 4, 8, 9",
      "topic": "서보·DC 모터 제어",
      "format": "개념",
      "title": "서보모터 특징",
      "sourceLocations": [
        {
          "file": "4주차+1회+-AIOT기초-강의자료.pptx",
          "slides": [
            4,
            8,
            9
          ]
        }
      ]
    },
    {
      "id": 20,
      "type": "mc",
      "q": "(핵심) Q20. 가변저항의 0~1023 값을 서보 각도 0~180도로 변환하려 한다. (A)~(C)에 들어갈 것은?\n\n#include <Servo.h>\nServo motor;\n\nvoid setup() {\n  motor.(A)(10);\n}\nvoid loop() {\n  int value = analogRead(A0);\n  int angle = (B)(value, 0, 1023, 0, 180);\n  motor.(C)(angle);\n}",
      "c": [
        "attach / constrain / write",
        "begin / map / write",
        "attach / map / write",
        "attach / map / analogWrite"
      ],
      "a": 2,
      "ex": [
        "constrain은 지정한 범위로 제한하는 함수이며 제시된 5인자 비례 변환 용도로 사용할 수 없습니다.",
        "이 Servo 객체에서 신호 핀을 지정하는 함수는 attach()입니다.",
        "attach로 신호 핀을 연결하고 map으로 범위를 변환한 뒤 write로 목표 각도를 지시합니다. map은 정수 연산이므로 중간값에 소수점 반올림을 임의로 적용하지 않습니다.",
        "Servo 객체에는 이 용도의 analogWrite 멤버가 없습니다. 목표 각도는 write()로 지정합니다."
      ],
      "source": "4주차+1회+-AIOT기초-강의자료.pptx / 슬라이드 8, 10",
      "topic": "서보·DC 모터 제어",
      "format": "코드 빈칸",
      "title": "가변저항-서보 매핑",
      "sourceLocations": [
        {
          "file": "4주차+1회+-AIOT기초-강의자료.pptx",
          "slides": [
            8,
            10
          ]
        }
      ],
      "codeQuestion": true
    },
    {
      "id": 21,
      "type": "mc",
      "q": "(핵심) Q21. 아래 코드에서 lastAngle=90, currentAngle=92일 때 동작과 필터의 목적을 올바르게 설명한 것은?\n\nif (abs(currentAngle - lastAngle) > 2) {\n  motor.write(currentAngle);\n  lastAngle = currentAngle;\n}",
      "c": [
        "차이가 양수이면 무조건 갱신하므로 91도와 92도 모두 즉시 반영한다.",
        "차이가 정확히 2이므로 갱신하지 않으며, 작은 입력 흔들림으로 인한 불필요한 구동을 줄인다.",
        "차이가 2이므로 즉시 92도로 갱신하며, 조건은 2 이상을 의미한다.",
        "각도와 무관하게 전원을 차단하여 모터를 완전히 분리한다."
      ],
      "a": 1,
      "ex": [
        "차이가 양수인지만 보는 것이 아니라 절댓값이 2를 초과하는지 검사합니다.",
        "조건은 2 이상이 아니라 2 초과입니다. 따라서 차이가 2인 경우 write를 실행하지 않고 이전 각도 90을 유지합니다.",
        "> 2와 >= 2는 다릅니다. 제시된 코드의 경계값을 확인해야 합니다.",
        "이 코드는 각도 갱신 여부만 결정하며 전원선 차단 명령은 포함하지 않습니다."
      ],
      "source": "4주차+1회+-AIOT기초-강의자료.pptx / 슬라이드 10; 4주차+2회+-AIOT기초-강의자료.pptx / 슬라이드 4",
      "topic": "서보·DC 모터 제어",
      "format": "코드 해석",
      "title": "데드존 필터 경계",
      "sourceLocations": [
        {
          "file": "4주차+1회+-AIOT기초-강의자료.pptx",
          "slides": [
            10
          ]
        },
        {
          "file": "4주차+2회+-AIOT기초-강의자료.pptx",
          "slides": [
            4
          ]
        }
      ],
      "codeQuestion": true
    },
    {
      "id": 22,
      "type": "mc",
      "q": "(핵심) Q22. 일정 시간 조작이 없을 때 호출하는 Servo 라이브러리의 motor.detach()를 가장 정확하게 설명한 것은?",
      "c": [
        "서보를 무조건 0도 위치로 이동시킨 후 고정한다.",
        "analogRead의 측정 해상도를 10비트에서 8비트로 바꾼다.",
        "모터 전원선을 물리적으로 분리하여 소비 전류가 반드시 0이 되게 한다.",
        "해당 서보에 대한 제어 펄스 출력을 중단한다."
      ],
      "a": 3,
      "ex": [
        "0도 목표 위치를 명령하는 함수는 write(0)이며 detach는 각도 지정 함수가 아닙니다.",
        "서보 연결 해제 함수는 ADC 해상도 변경과 관계없습니다.",
        "제어 신호 중단과 전원 차단은 다른 동작입니다. 강의의 절전 설명을 물리적 전원 단절로 일반화하면 안 됩니다.",
        "detach는 서보 제어 신호 생성을 중단하는 기능입니다. 전원선 자체를 물리적으로 끊는 기능은 아니므로 모든 모터의 소비 전류나 발열이 반드시 0이 된다고 보장할 수는 없습니다."
      ],
      "source": "4주차+2회+-AIOT기초-강의자료.pptx / 슬라이드 3; 보충 확인: Arduino Servo 공식 AVR 구현 Servo.cpp의 detach()",
      "topic": "서보·DC 모터 제어",
      "format": "개념",
      "title": "detach 의미",
      "sourceLocations": [
        {
          "file": "4주차+2회+-AIOT기초-강의자료.pptx",
          "slides": [
            3
          ]
        }
      ]
    },
    {
      "id": 23,
      "type": "mc",
      "q": "(핵심) Q23. L298N의 한 DC 모터 채널에서 방향 제어와 PWM 속도 제어를 올바르게 연결한 것은?\n(강의의 ENA 점퍼를 제거하고 외부 PWM을 연결하는 구성을 가정한다.)",
      "c": [
        "IN1·IN2의 조합으로 방향을 정하고 ENA에 PWM을 입력해 속도를 조절한다.",
        "ENA·ENB 두 핀의 조합으로 한 모터의 방향을 정하고 IN1에만 전원을 공급한다.",
        "PWM을 입력하려면 ENA 점퍼를 반드시 계속 꽂아 두어야 한다.",
        "IN1·IN2는 온습도 입력 핀이며 ENA는 LCD 주소 입력 핀이다."
      ],
      "a": 0,
      "ex": [
        "강의에서는 IN1=HIGH, IN2=LOW와 그 반대 조합으로 서로 반대 방향을 지정합니다. ENA는 해당 채널 활성화 및 PWM 속도 제어에 사용합니다.",
        "ENA와 ENB는 각각의 모터 채널을 제어합니다. 한 채널의 방향 입력은 IN1·IN2입니다.",
        "강의의 외부 PWM 제어 구성에서는 ENA 점퍼를 제거한 뒤 PWM 신호를 연결합니다.",
        "L298N의 방향·활성화 제어 핀을 다른 주변장치 기능과 혼동한 설명입니다."
      ],
      "source": "4주차+2회+-AIOT기초-강의자료.pptx / 슬라이드 7; 4주차+3회+-AIOT기초-강의자료.pptx / 슬라이드 2, 3",
      "topic": "서보·DC 모터 제어",
      "format": "개념",
      "title": "L298N 방향과 속도 핀",
      "sourceLocations": [
        {
          "file": "4주차+2회+-AIOT기초-강의자료.pptx",
          "slides": [
            7
          ]
        },
        {
          "file": "4주차+3회+-AIOT기초-강의자료.pptx",
          "slides": [
            2,
            3
          ]
        }
      ]
    },
    {
      "id": 24,
      "type": "mc",
      "q": "(핵심) Q24. UNO R3에서 가변저항으로 L298N 속도를 조절하려 한다. 방향 제어와 핀 설정은 끝났다고 할 때 (A)~(C)에 들어갈 것은?\n\nint value = (A)(A0);\nint speed = map(value, 0, 1023, 0, (B));\n(C)(ENA, speed);",
      "c": [
        "digitalRead / 255 / analogWrite",
        "analogRead / 1023 / analogWrite",
        "analogRead / 255 / analogWrite",
        "analogRead / 255 / digitalWrite"
      ],
      "a": 2,
      "ex": [
        "digitalRead는 HIGH/LOW만 구분하므로 가변저항의 여러 단계 입력을 읽을 수 없습니다.",
        "UNO R3 기본 analogWrite의 PWM 입력 범위는 0~255입니다. ADC 입력 범위와 혼동하면 안 됩니다.",
        "가변저항의 10비트 입력 범위 0~1023을 PWM 출력 범위 0~255로 변환합니다. ENA가 PWM 가능한 핀에 연결되어 있다고 가정합니다.",
        "digitalWrite는 여러 단계의 PWM 듀티 값을 출력하는 용도가 아니라 HIGH/LOW 상태를 설정합니다."
      ],
      "source": "4주차+3회+-AIOT기초-강의자료.pptx / 슬라이드 4",
      "topic": "서보·DC 모터 제어",
      "format": "코드 빈칸",
      "title": "ADC-PWM 범위 변환",
      "sourceLocations": [
        {
          "file": "4주차+3회+-AIOT기초-강의자료.pptx",
          "slides": [
            4
          ]
        }
      ],
      "codeQuestion": true
    },
    {
      "id": 25,
      "type": "mc",
      "q": "(핵심) Q25. DC 모터에 낮은 PWM을 주었더니 소리만 나고 처음 회전을 시작하지 못한다. 강의의 킥스타트(Kick-start) 방식에 해당하는 것은?",
      "c": [
        "모터 방향 입력을 읽기 전용 INPUT으로 바꾸어 구동 전류를 늘린다.",
        "처음 출발할 때만 짧게 높은 PWM을 준 뒤 목표의 낮은 PWM으로 낮춘다.",
        "시작 순간의 PWM을 더 낮춰 정지 마찰을 증가시킨다.",
        "정상 회전하는 동안에도 매 loop마다 PWM을 255와 0으로 강제 반복한다."
      ],
      "a": 1,
      "ex": [
        "제어 핀을 INPUT으로 바꾼다고 구동 전류가 커지는 것은 아닙니다.",
        "정지 마찰을 이겨낼 수 있도록 시작 순간에 높은 구동력을 주는 방식입니다. 강의는 구동 상태 플래그를 사용해 매 반복마다 기동 펄스를 다시 주지 않도록 합니다.",
        "문제 상황은 시작 구동력이 부족한 것이므로 제시한 방향은 원인을 해결하지 못합니다.",
        "기동이 필요한 순간을 구분하는 것이 핵심입니다. 매번 시작 동작을 반복하는 것이 목적은 아닙니다."
      ],
      "source": "4주차+3회+-AIOT기초-강의자료.pptx / 슬라이드 3, 4, 5",
      "topic": "서보·DC 모터 제어",
      "format": "개념",
      "title": "킥스타트",
      "sourceLocations": [
        {
          "file": "4주차+3회+-AIOT기초-강의자료.pptx",
          "slides": [
            3,
            4,
            5
          ]
        }
      ]
    },
    {
      "id": 26,
      "type": "mc",
      "q": "(핵심) Q26. 다음은 강의의 자동·수동 선풍기 제어를 축약한 코드이다. dial=512, h=65.0일 때 모드와 PWM 값은?\n\nbool isAutoMode = !(dial < 450 || dial > 580);\nint speed;\nif (isAutoMode) {\n  if (h >= 75.0) speed = 255;\n  else if (h >= 60.0) speed = 130;\n  else speed = 0;\n} else {\n  // 수동 제어\n}\n// h는 정상적으로 읽힌 습도이며 방향 제어 부분은 생략했다.",
      "c": [
        "수동 모드 / 130",
        "자동 모드 / 0",
        "자동 모드 / 255",
        "자동 모드 / 130"
      ],
      "a": 3,
      "ex": [
        "512는 수동 영역인 450 미만 또는 580 초과에 해당하지 않습니다.",
        "0은 습도가 60 미만일 때의 분기입니다.",
        "자동 모드는 맞지만 255는 습도 75 이상인 경우입니다.",
        "512는 450~580 안에 있으므로 자동 모드입니다. 습도 65는 60 이상 75 미만이므로 PWM은 130입니다."
      ],
      "source": "5주차+1회+-AIOT기초-강의자료.pptx / 슬라이드 4",
      "topic": "서보·DC 모터 제어",
      "format": "코드 해석",
      "title": "자동·수동 모드와 경계 조건",
      "sourceLocations": [
        {
          "file": "5주차+1회+-AIOT기초-강의자료.pptx",
          "slides": [
            4
          ]
        }
      ],
      "codeQuestion": true
    },
    {
      "id": 27,
      "type": "mc",
      "q": "(핵심) Q27. HC-SR04의 트리거를 출력하고 Echo의 HIGH 유지 시간을 측정하려 한다. (A)~(C)에 들어갈 것은?\n\nvoid setup() {\n  pinMode(trigPin, (A));\n  pinMode(echoPin, (B));\n}\n// 트리거 펄스를 출력한 다음 실행한다.\nunsigned long duration = (C)(echoPin, HIGH, 30000UL);",
      "c": [
        "OUTPUT / INPUT / pulseIn",
        "INPUT / OUTPUT / pulseIn",
        "OUTPUT / INPUT / analogRead",
        "OUTPUT / INPUT / millis"
      ],
      "a": 0,
      "ex": [
        "Trig는 아두이노가 센서에 보내는 출력, Echo는 센서에서 받는 입력입니다. pulseIn은 지정한 펄스의 지속 시간을 마이크로초로 측정합니다.",
        "Trig와 Echo의 입출력 방향이 바뀌었습니다.",
        "analogRead는 ADC 값 판독 함수이며 펄스의 HIGH 지속 시간을 재는 함수가 아닙니다.",
        "millis는 프로그램 시작 이후의 경과 시각을 반환하며 이처럼 핀의 펄스를 측정하는 인자를 받지 않습니다."
      ],
      "source": "5주차+2회+-AIOT기초-강의자료.pptx / 슬라이드 3, 4, 5; 5주차+3회+-AIOT기초-강의자료.pptx / 슬라이드 3",
      "topic": "초음파·RGB·주차 경보",
      "format": "코드 빈칸",
      "title": "Trig Echo와 pulseIn",
      "sourceLocations": [
        {
          "file": "5주차+2회+-AIOT기초-강의자료.pptx",
          "slides": [
            3,
            4,
            5
          ]
        },
        {
          "file": "5주차+3회+-AIOT기초-강의자료.pptx",
          "slides": [
            3
          ]
        }
      ],
      "codeQuestion": true
    },
    {
      "id": 28,
      "type": "mc",
      "q": "(핵심) Q28. 초음파를 보낸 뒤 반사파를 받을 때까지 1,000μs가 걸렸다. 음속을 340m/s로 가정하면 물체까지의 편도 거리는 몇 cm인가?",
      "c": [
        "170cm",
        "34cm",
        "17cm",
        "1.7cm"
      ],
      "a": 2,
      "ex": [
        "μs를 초로 바꾸거나 m를 cm로 바꿀 때 자리수를 잘못 계산한 값입니다.",
        "34cm는 초음파의 왕복 이동 거리입니다. 물체까지의 거리는 그 절반입니다.",
        "340m/s는 0.034cm/μs입니다. 왕복 시간 1,000μs에 0.034를 곱하고 2로 나누면 편도 거리 17cm가 됩니다.",
        "정확한 환산 계수는 0.034cm/μs이며 계산 결과는 17cm입니다."
      ],
      "source": "5주차+1회+-AIOT기초-강의자료.pptx / 슬라이드 6, 7; 5주차+3회+-AIOT기초-강의자료.pptx / 슬라이드 3",
      "topic": "초음파·RGB·주차 경보",
      "format": "계산",
      "title": "초음파 거리 계산",
      "sourceLocations": [
        {
          "file": "5주차+1회+-AIOT기초-강의자료.pptx",
          "slides": [
            6,
            7
          ]
        },
        {
          "file": "5주차+3회+-AIOT기초-강의자료.pptx",
          "slides": [
            3
          ]
        }
      ]
    },
    {
      "id": 29,
      "type": "mc",
      "q": "(핵심) Q29. duration = pulseIn(echoPin, HIGH, 30000UL);에서 지정한 제한 시간 안에 정상 펄스 측정이 완료되지 않았다. 반환값과 후속 처리로 알맞은 것은?",
      "c": [
        "NaN이 반환되므로 반환형은 반드시 float이어야 한다.",
        "0이 반환될 수 있으며, 이를 곧바로 실제 거리 0cm로 확정하지 않고 측정 실패로 처리한다.",
        "-1이 자동 반환되므로 0은 항상 실제 물체가 센서에 닿았다는 뜻이다.",
        "30000이 반환되며 이전의 정상 거리를 자동으로 보존한다."
      ],
      "a": 1,
      "ex": [
        "pulseIn의 반환형은 unsigned long입니다. DHT 함수의 float·NaN 처리와 구별해야 합니다.",
        "타임아웃 시 반환되는 0은 유효한 거리 측정과 구별해야 합니다. timeout과 반환 시간의 단위는 μs이며 30000μs는 30ms입니다.",
        "pulseIn 자체의 타임아웃 반환값은 0입니다. -1은 별도 함수에서 오류 표시로 정할 수 있는 값이지 pulseIn의 기본 반환 규칙이 아닙니다.",
        "이 함수가 이전 측정 거리를 자동으로 보존하는 것은 아닙니다."
      ],
      "source": "5주차+2회+-AIOT기초-강의자료.pptx / 슬라이드 5; 5주차+3회+-AIOT기초-강의자료.pptx / 슬라이드 7; 보충 확인: ArduinoCore-avr wiring_pulse.c",
      "topic": "초음파·RGB·주차 경보",
      "format": "개념",
      "title": "pulseIn 타임아웃",
      "sourceLocations": [
        {
          "file": "5주차+2회+-AIOT기초-강의자료.pptx",
          "slides": [
            5
          ]
        },
        {
          "file": "5주차+3회+-AIOT기초-강의자료.pptx",
          "slides": [
            7
          ]
        }
      ]
    },
    {
      "id": 30,
      "type": "mc",
      "q": "(핵심) Q30. 초음파 센서의 거리값이 부정확해질 수 있는 원인으로 옳은 것은?",
      "c": [
        "초음파는 모든 반사면에서 센서 방향으로 같은 세기로 돌아온다.",
        "음속은 온도와 관계없이 항상 정확히 동일하므로 환경에 따른 오차가 없다.",
        "왕복 시간을 사용하면 온도나 물체 형태와 관계없이 오차가 자동 제거된다.",
        "온도에 따른 음속 변화와 반사면의 형태·각도가 측정에 영향을 줄 수 있다."
      ],
      "a": 3,
      "ex": [
        "반사면의 형태나 각도, 거리 등에 따라 되돌아오는 신호가 달라질 수 있습니다.",
        "계산 예제에서 고정 음속을 가정할 수는 있지만 실제 음속은 환경 조건에 따라 달라집니다.",
        "왕복 시간의 절반을 사용하는 것은 편도 거리 계산에 필요한 과정이지 모든 오차를 보정하는 과정이 아닙니다.",
        "강의는 온도 변화, 굴곡진 반사면, 중간 물체의 반사 등을 오차 요인으로 설명합니다. 따라서 비정상적인 거리값을 걸러내는 검증도 중요합니다."
      ],
      "source": "5주차+2회+-AIOT기초-강의자료.pptx / 슬라이드 2; 5주차+3회+-AIOT기초-강의자료.pptx / 슬라이드 7",
      "topic": "초음파·RGB·주차 경보",
      "format": "개념",
      "title": "초음파 측정의 한계",
      "sourceLocations": [
        {
          "file": "5주차+2회+-AIOT기초-강의자료.pptx",
          "slides": [
            2
          ]
        },
        {
          "file": "5주차+3회+-AIOT기초-강의자료.pptx",
          "slides": [
            7
          ]
        }
      ]
    },
    {
      "id": 31,
      "type": "mc",
      "q": "(핵심) Q31. 기본 설정의 UNO R3에서 PWM에 대한 설명으로 옳은 것은?\n(다른 라이브러리가 타이머 설정을 변경하지 않았다고 가정한다.)",
      "c": [
        "D3·D5·D6·D9·D10·D11에서 PWM을 사용할 수 있고, analogWrite의 값은 기본적으로 0~255이다.",
        "analogWrite(pin, 0)은 최대 출력이고 255는 항상 출력 중단이다.",
        "PWM은 A0~A5에서만 가능하며 기본 출력값은 0~1023이다.",
        "analogWrite(pin, 128)은 핀에 정확한 2.5V 직류를 계속 출력한다."
      ],
      "a": 0,
      "ex": [
        "PWM은 HIGH 구간의 비율을 조절합니다. 0은 계속 LOW, 255는 계속 HIGH이며 중간값은 펄스의 듀티를 바꿉니다. 이는 핀에서 연속적인 직류 전압을 직접 생성하는 DAC와 구별됩니다.",
        "PWM 출력 자체의 기준에서 0과 255의 의미가 뒤바뀌었습니다. 공통 애노드 LED의 밝기 해석과 핀의 출력 상태는 구별해야 합니다.",
        "A0~A5의 ADC 입력과 디지털 PWM 출력을 혼동한 설명입니다.",
        "중간 PWM 값은 대략 절반의 듀티를 갖는 펄스를 만듭니다. 평균 효과를 2.5V 정도로 설명할 수는 있지만 순간 파형이 일정한 2.5V인 것은 아닙니다."
      ],
      "source": "5주차+2회+-AIOT기초-강의자료.pptx / 슬라이드 14, 15",
      "topic": "초음파·RGB·주차 경보",
      "format": "개념",
      "title": "PWM 듀티와 출력 핀",
      "sourceLocations": [
        {
          "file": "5주차+2회+-AIOT기초-강의자료.pptx",
          "slides": [
            14,
            15
          ]
        }
      ]
    },
    {
      "id": 32,
      "type": "mc",
      "q": "(핵심) Q32. 직접 구동하는 RGB LED에서 공통 캐소드형과 공통 애노드형을 올바르게 비교한 것은?\n(전압·전류 조건과 전류 제한 저항은 적절히 갖추었다고 가정한다.)",
      "c": [
        "공통 캐소드형과 공통 애노드형은 모두 공통 단자를 GND에 연결한다.",
        "공통 단자는 데이터 전용이므로 전원이나 GND에 연결하지 않는다.",
        "공통 캐소드형은 공통 단자를 GND에 연결하고 색상 핀 HIGH에서 켜지며, 공통 애노드형은 공통 단자를 VCC에 연결하고 색상 핀 LOW에서 켜진다.",
        "공통 캐소드형은 LOW에서 켜지고 공통 애노드형은 HIGH에서 켜진다."
      ],
      "a": 2,
      "ex": [
        "공통 애노드형의 공통 단자는 양극이므로 VCC 쪽에 연결합니다.",
        "공통 단자는 세 색상 LED의 공통 전극이며 해당 형식에 맞게 전원 또는 GND와 연결됩니다.",
        "두 방식은 공통으로 묶이는 전극이 달라 색상 채널의 활성 레벨이 반대입니다. RGB 코드를 해석할 때 LED 형식을 먼저 확인해야 합니다.",
        "제시된 직접 구동 조건에서 두 형식의 활성 레벨이 뒤바뀌었습니다."
      ],
      "source": "5주차+2회+-AIOT기초-강의자료.pptx / 슬라이드 6, 10, 11",
      "topic": "초음파·RGB·주차 경보",
      "format": "개념",
      "title": "공통 캐소드·애노드",
      "sourceLocations": [
        {
          "file": "5주차+2회+-AIOT기초-강의자료.pptx",
          "slides": [
            6,
            10,
            11
          ]
        }
      ]
    },
    {
      "id": 33,
      "type": "mc",
      "q": "(핵심) Q33. 공통 캐소드 RGB LED에서 아래 코드로 합성하려는 색은 무엇인가?\n\nanalogWrite(redPin, 255);\nanalogWrite(greenPin, 255);\nanalogWrite(bluePin, 0);",
      "c": [
        "청록색",
        "노란색",
        "보라색 계열",
        "흰색"
      ],
      "a": 1,
      "ex": [
        "청록색은 초록과 파랑의 조합이며 이 코드에서는 빨강이 켜지고 파랑이 꺼집니다.",
        "빨강과 초록을 함께 켜고 파랑을 끄는 빛의 혼합으로 노란색을 만듭니다. 실제 색감은 LED 채널별 광량 등에 따라 달라질 수 있습니다.",
        "보라색 계열은 빨강과 파랑의 조합이며 이 코드에서는 파랑이 꺼져 있습니다.",
        "이 예제에서 흰색은 빨강·초록·파랑을 모두 켜는 조합입니다."
      ],
      "source": "5주차+2회+-AIOT기초-강의자료.pptx / 슬라이드 13; 5주차+3회+-AIOT기초-강의자료.pptx / 슬라이드 5",
      "topic": "초음파·RGB·주차 경보",
      "format": "코드 해석",
      "title": "RGB 색 혼합",
      "sourceLocations": [
        {
          "file": "5주차+2회+-AIOT기초-강의자료.pptx",
          "slides": [
            13
          ]
        },
        {
          "file": "5주차+3회+-AIOT기초-강의자료.pptx",
          "slides": [
            5
          ]
        }
      ],
      "codeQuestion": true
    },
    {
      "id": 34,
      "type": "mc",
      "q": "(핵심) Q34. 아래 3단계 주차 경보에서 dist가 각각 15, 40, 41일 때 색을 순서대로 고른 것은?\n\nif (dist <= 0 || dist > 100) return;\nif (dist <= 15) {\n  // 빨강: 위험\n} else if (dist <= 40) {\n  // 노랑: 주의\n} else {\n  // 초록: 안전\n}",
      "c": [
        "빨강 / 빨강 / 노랑",
        "초록 / 노랑 / 빨강",
        "노랑 / 초록 / 초록",
        "빨강 / 노랑 / 초록"
      ],
      "a": 3,
      "ex": [
        "빨강의 상한은 15이고 노랑의 상한은 40입니다.",
        "거리가 가까울수록 위험, 멀수록 안전이라는 조건의 방향이 뒤바뀌었습니다.",
        "두 경계값 15와 40에 붙은 <=를 <로 잘못 읽은 결과입니다.",
        "15는 위험 구간에 포함되고 40은 주의 구간에 포함됩니다. 41은 40을 초과하므로 안전 구간입니다."
      ],
      "source": "5주차+3회+-AIOT기초-강의자료.pptx / 슬라이드 8",
      "topic": "초음파·RGB·주차 경보",
      "format": "코드 해석",
      "title": "주차 경보 경계값",
      "sourceLocations": [
        {
          "file": "5주차+3회+-AIOT기초-강의자료.pptx",
          "slides": [
            8
          ]
        }
      ],
      "codeQuestion": true
    },
    {
      "id": 35,
      "type": "mc",
      "q": "(핵심) Q35. PIR(Passive Infrared) 센서가 움직임을 감지하는 원리로 옳은 것은?",
      "c": [
        "인체 등에서 방출되는 적외선의 변화를 수동적으로 감지한다.",
        "레이저를 발사하여 물체 표면의 색상을 분류한다.",
        "센서가 초음파를 발사한 뒤 왕복 시간을 측정한다.",
        "물체의 습도가 변하는 정도를 측정해 사람인지 판별한다."
      ],
      "a": 0,
      "ex": [
        "PIR은 적외선을 쏜 뒤 반사 시간을 재는 센서가 아닙니다. 움직임에 따른 적외선 변화에 반응하므로 움직이지 않는 사람의 존재를 항상 보장하여 검출하는 것으로 해석해서는 안 됩니다.",
        "PIR은 레이저 반사나 색상 분류 장치가 아닙니다.",
        "이것은 초음파 거리 센서의 측정 원리입니다.",
        "PIR의 핵심 검출 신호는 습도가 아닌 적외선 변화입니다."
      ],
      "source": "6주차+2회+-AIOT기초-강의자료.pptx / 슬라이드 3, 9",
      "topic": "PIR·릴레이",
      "format": "개념",
      "title": "PIR 감지 원리",
      "sourceLocations": [
        {
          "file": "6주차+2회+-AIOT기초-강의자료.pptx",
          "slides": [
            3,
            9
          ]
        }
      ]
    },
    {
      "id": 36,
      "type": "mc",
      "q": "(핵심) Q36. 일반적인 비래칭 전환접점 릴레이에서 코일이 여자되지 않은 상태와 여자된 상태의 접점을 올바르게 연결한 것은?",
      "c": [
        "비여자: COM–NO 연결 / 여자: COM–NC 연결",
        "비여자와 여자 모두 COM–NO–NC 세 접점이 항상 연결된다.",
        "비여자: COM–NC 연결 / 여자: COM–NO 연결",
        "COM은 입력 신호 핀이고 NO와 NC는 I2C 데이터선이다."
      ],
      "a": 2,
      "ex": [
        "Normally Open과 Normally Closed의 평상시 의미가 뒤바뀌었습니다.",
        "전환접점은 두 경로 중 한쪽을 선택하는 구조이며 세 접점을 항상 연결하지 않습니다.",
        "COM은 공통 단자, NC는 평상시 닫힌 접점, NO는 평상시 열린 접점입니다. 모듈 입력이 HIGH일 때 여자되는지 LOW일 때 여자되는지는 별도의 하드웨어 조건입니다.",
        "COM·NO·NC는 부하 측 접점 명칭입니다. 모듈의 제어 신호 입력과 구별해야 합니다."
      ],
      "source": "6주차+2회+-AIOT기초-강의자료.pptx / 슬라이드 5, 8, 10",
      "topic": "PIR·릴레이",
      "format": "개념",
      "title": "릴레이 COM NO NC",
      "sourceLocations": [
        {
          "file": "6주차+2회+-AIOT기초-강의자료.pptx",
          "slides": [
            5,
            8,
            10
          ]
        }
      ]
    },
    {
      "id": 37,
      "type": "mc",
      "q": "(핵심) Q37. HIGH에서 켜지는 릴레이 모듈을 사용해 PIR 감지 시 켜려 한다. (A)~(C)에 들어갈 것은?\n\nvoid setup() {\n  pinMode(pirPin, INPUT);\n  pinMode(relayPin, (A));\n}\nvoid loop() {\n  int motion = (B)(pirPin);\n  if (motion == HIGH) {\n    (C)(relayPin, HIGH);\n  } else {\n    (C)(relayPin, LOW);\n  }\n}",
      "c": [
        "OUTPUT / digitalWrite / digitalRead",
        "OUTPUT / digitalRead / digitalWrite",
        "OUTPUT / analogRead / digitalWrite",
        "INPUT / digitalRead / digitalWrite"
      ],
      "a": 1,
      "ex": [
        "입력값을 읽는 함수와 출력 상태를 설정하는 함수가 뒤바뀌었습니다.",
        "PIR의 디지털 상태는 digitalRead로 읽고 릴레이 제어 핀은 OUTPUT으로 두어 digitalWrite로 구동합니다. 문제는 HIGH 활성 모듈을 명시했습니다.",
        "이 실습에서는 PIR의 HIGH/LOW 디지털 출력을 읽으므로 digitalRead를 사용합니다.",
        "릴레이의 제어 신호를 출력하려면 제어 핀을 OUTPUT으로 설정해야 합니다."
      ],
      "source": "6주차+2회+-AIOT기초-강의자료.pptx / 슬라이드 9, 10, 11",
      "topic": "PIR·릴레이",
      "format": "코드 빈칸",
      "title": "디지털 입력과 릴레이 출력",
      "sourceLocations": [
        {
          "file": "6주차+2회+-AIOT기초-강의자료.pptx",
          "slides": [
            9,
            10,
            11
          ]
        }
      ],
      "codeQuestion": true
    },
    {
      "id": 38,
      "type": "mc",
      "q": "(핵심) Q38. 다음 코드에서 처음 lastPowerState=false이고 motion=HIGH가 여러 loop에 걸쳐 유지된다. 설명으로 옳은 것은?\n\nif (motion == HIGH && !lastPowerState) {\n  digitalWrite(relayPin, HIGH);\n  lastPowerState = true;\n  Serial.println(\"POWER ON\");\n} else if (motion == LOW && lastPowerState) {\n  digitalWrite(relayPin, LOW);\n  lastPowerState = false;\n}",
      "c": [
        "bool 변수는 자동으로 매 loop마다 false가 되어 상태를 기억할 수 없다.",
        "motion이 HIGH인 모든 loop에서 POWER ON을 계속 출력한다.",
        "lastPowerState가 true가 되면 PIR 입력값도 자동으로 LOW로 바뀐다.",
        "처음 상태가 바뀌는 순간에만 POWER ON을 출력하고 같은 HIGH가 유지되면 중복 실행하지 않는다."
      ],
      "a": 3,
      "ex": [
        "예제의 유지되는 상태 변수는 매 loop마다 자동 초기화되는 변수가 아닙니다.",
        "첫 실행 뒤 lastPowerState가 true가 되어 !lastPowerState 조건이 거짓이 됩니다.",
        "소프트웨어 상태 변수 변경이 센서의 물리적 출력값을 바꾸지는 않습니다.",
        "플래그가 현재 상태를 기억하므로 상태가 변하지 않은 동안 중복 동작을 줄입니다. 실제 입력 자체가 HIGH·LOW로 빠르게 흔들리는 현상까지 이 플래그 하나로 완전히 제거하는 것은 아닙니다."
      ],
      "source": "6주차+3회+-AIOT기초-강의자료.pptx / 슬라이드 2",
      "topic": "PIR·릴레이",
      "format": "코드 해석",
      "title": "상태 플래그",
      "sourceLocations": [
        {
          "file": "6주차+3회+-AIOT기초-강의자료.pptx",
          "slides": [
            2
          ]
        }
      ],
      "codeQuestion": true
    },
    {
      "id": 39,
      "type": "mc",
      "q": "(핵심) Q39. 마지막 움직임 감지 후 5초 동안 새 감지가 없을 때 릴레이를 끄려 한다. (A), (B)에 들어갈 것은?\n\nif (motion == HIGH) {\n  digitalWrite(relayPin, HIGH);\n  applianceOn = true;\n  lastDetectedTime = (A);\n}\nif (applianceOn && (B) >= 5000UL) {\n  digitalWrite(relayPin, LOW);\n  applianceOn = false;\n}\n// lastDetectedTime은 unsigned long이다.",
      "c": [
        "millis() / millis() - lastDetectedTime",
        "0 / millis() - lastDetectedTime",
        "millis() / millis() + lastDetectedTime",
        "millis() / lastDetectedTime - millis()"
      ],
      "a": 0,
      "ex": [
        "감지될 때마다 마지막 감지 시각을 갱신하고 그 시각 이후의 경과 시간을 확인합니다. 새로운 감지가 계속되면 종료 기준도 갱신됩니다.",
        "항상 0을 저장하면 마지막 감지 시각이 아니라 프로그램 시작 시각을 기준으로 판단하게 됩니다.",
        "시각의 합은 마지막 감지 이후의 경과 시간이 아닙니다.",
        "뺄셈 방향이 뒤바뀌었습니다. 현재 시각에서 이전 시각을 빼야 합니다."
      ],
      "source": "6주차+3회+-AIOT기초-강의자료.pptx / 슬라이드 5",
      "topic": "PIR·릴레이",
      "format": "코드 빈칸",
      "title": "마지막 감지 기준 타이머",
      "sourceLocations": [
        {
          "file": "6주차+3회+-AIOT기초-강의자료.pptx",
          "slides": [
            5
          ]
        }
      ],
      "codeQuestion": true
    },
    {
      "id": 40,
      "type": "mc",
      "q": "(핵심) Q40. PIR가 HIGH이고 습도가 65% 이상일 때만 팬을 켜려 한다. 두 조건을 올바르게 표현한 것은?\n(h는 isnan 검사에 통과한 정상 습도 값이다.)",
      "c": [
        "motion == LOW && h >= 65.0",
        "motion == HIGH && h > 65.0",
        "motion == HIGH && h >= 65.0",
        "motion == HIGH || h >= 65.0"
      ],
      "a": 2,
      "ex": [
        "사람 움직임을 감지한 HIGH 조건이 반대로 바뀌었습니다.",
        "습도가 정확히 65%인 경우를 제외하므로 65% 이상이라는 조건과 다릅니다.",
        "두 조건을 동시에 만족해야 하므로 논리곱 &&를 사용합니다. 65% 자체도 포함하므로 >=입니다.",
        "||는 둘 중 하나만 참이어도 동작하므로 요구 조건보다 넓습니다."
      ],
      "source": "6주차+3회+-AIOT기초-강의자료.pptx / 슬라이드 6",
      "topic": "PIR·릴레이",
      "format": "개념",
      "title": "PIR와 습도 다중 조건",
      "sourceLocations": [
        {
          "file": "6주차+3회+-AIOT기초-강의자료.pptx",
          "slides": [
            6
          ]
        }
      ]
    },
    {
      "id": 41,
      "type": "mc",
      "q": "(핵심) Q41. 두 LED 상태를 정의하고 상태별 코드를 실행하려 한다. (A)~(C)에 들어갈 것은?\n\n(A) LedState { LED_OFF, LED_ON };\nLedState state = LED_OFF;\n\nswitch (state) {\n  (B) LED_OFF:\n    digitalWrite(13, LOW);\n    (C);\n  (B) LED_ON:\n    digitalWrite(13, HIGH);\n    (C);\n}",
      "c": [
        "enum / if / break",
        "enum / case / break",
        "enum / case / continue",
        "switch / case / break"
      ],
      "a": 1,
      "ex": [
        "switch의 분기 표시는 if가 아니라 case 값: 형식입니다.",
        "enum은 이름을 붙인 상태 값을 정의합니다. switch 안의 분기는 case로 지정하며 break로 해당 분기를 끝내 의도하지 않은 다음 분기 실행을 막습니다.",
        "continue는 반복문의 다음 반복으로 이동하는 문장이며 이 코드의 switch 분기를 끝내는 용도로 쓰지 않습니다.",
        "여러 상태 이름을 가진 열거형을 정의하는 예약어는 enum입니다."
      ],
      "source": "7주차+1회+-AIOT기초-강의자료.pptx / 슬라이드 3, 4, 5",
      "topic": "상태·조도·부저",
      "format": "코드 빈칸",
      "title": "enum switch break",
      "sourceLocations": [
        {
          "file": "7주차+1회+-AIOT기초-강의자료.pptx",
          "slides": [
            3,
            4,
            5
          ]
        }
      ],
      "codeQuestion": true
    },
    {
      "id": 42,
      "type": "mc",
      "q": "(핵심) Q42. CdS 조도 센서(광저항)의 원리와 아날로그 측정값에 대한 설명으로 가장 정확한 것은?",
      "c": [
        "analogRead(A0)의 정수는 회로 보정 없이 언제나 정확한 lux 값이다.",
        "CdS는 초음파 왕복 시간을 저항으로 바꾸어 밝기를 측정한다.",
        "빛이 강해지면 저항값이 반드시 커지고 어떤 회로에서도 ADC 값은 증가한다.",
        "빛이 강해지면 광저항의 저항값은 작아지며, ADC 값이 증가할지 감소할지는 분압 회로 연결에 따라 달라진다."
      ],
      "a": 3,
      "ex": [
        "ADC 수치와 물리적 조도 단위 lux는 다르며 직접 같은 값으로 간주할 수 없습니다.",
        "CdS의 입력은 빛이며 초음파 거리 측정과 무관합니다.",
        "광저항은 보통 빛이 강할수록 저항이 작아집니다. ADC 변화 방향도 회로 조건이 필요합니다.",
        "광저항의 저항 변화와 A0에서 읽는 전압 변화는 구별해야 합니다. 따라서 특정 강의 코드의 어두움 판정 부등식을 모든 회로에 그대로 적용하면 안 됩니다."
      ],
      "source": "7주차+2회+-AIOT기초-강의자료.pptx / 슬라이드 2; 7주차+3회+-AIOT기초-강의자료.pptx / 슬라이드 2, 4",
      "topic": "상태·조도·부저",
      "format": "개념",
      "title": "CdS 원리와 회로 조건",
      "sourceLocations": [
        {
          "file": "7주차+2회+-AIOT기초-강의자료.pptx",
          "slides": [
            2
          ]
        },
        {
          "file": "7주차+3회+-AIOT기초-강의자료.pptx",
          "slides": [
            2,
            4
          ]
        }
      ]
    },
    {
      "id": 43,
      "type": "mc",
      "q": "(핵심) Q43. 액티브 부저와 패시브 부저를 올바르게 비교한 것은?",
      "c": [
        "액티브 부저는 발진 회로가 내장되어 정격 직류 전원으로 발음할 수 있고, 패시브 부저는 외부의 주기적 구동 신호가 필요하다.",
        "액티브와 패시브의 차이는 부저 색상뿐이며 내부 구동 방식은 같다.",
        "액티브 부저에만 tone()을 사용할 수 있고 패시브 부저에는 사용할 수 없다.",
        "패시브 부저는 내부 발진 회로 때문에 어떤 직류 전압에서도 모든 음계를 자동 재생한다."
      ],
      "a": 0,
      "ex": [
        "패시브 부저는 외부 구동 주파수를 바꾸어 서로 다른 높이의 소리를 만드는 실습에 적합합니다. 액티브 부저의 내장 발진 여부와 구별하세요.",
        "핵심 차이는 발진 회로 내장 여부와 외부 구동 신호의 필요성입니다.",
        "강의에서는 패시브 부저에 tone()으로 주파수 신호를 만들어 음계를 재생합니다.",
        "외부 주파수 신호가 필요한 패시브의 특성과 다르며 임의 전압을 인가해도 된다는 뜻도 아닙니다."
      ],
      "source": "7주차+2회+-AIOT기초-강의자료.pptx / 슬라이드 3, 4, 5, 7",
      "topic": "상태·조도·부저",
      "format": "개념",
      "title": "액티브·패시브 부저",
      "sourceLocations": [
        {
          "file": "7주차+2회+-AIOT기초-강의자료.pptx",
          "slides": [
            3,
            4,
            5,
            7
          ]
        }
      ]
    },
    {
      "id": 44,
      "type": "mc",
      "q": "(핵심) Q44. 다음 두 명령을 올바르게 설명한 것은?\n\n// 명령 1\ntone(buzzerPin, 1000, 200);\n// 명령 2\nnoTone(buzzerPin);",
      "c": [
        "명령 1은 1000ms 동안 프로그램 전체를 반드시 멈춘 뒤 200개의 소리를 출력한다.",
        "명령 1은 200Hz 신호를 1000ms 동안 생성하고, 명령 2는 주파수를 두 배로 만든다.",
        "명령 1은 1000Hz 신호를 200ms 동안 생성하도록 요청하고, 명령 2는 해당 핀의 tone 출력을 중단한다.",
        "명령 1은 1000V 전압을 출력하며, 명령 2는 전압을 200V로 낮춘다."
      ],
      "a": 2,
      "ex": [
        "tone의 인자를 delay 시간이나 반복 횟수로 해석하면 안 됩니다.",
        "주파수와 시간의 인자 순서가 바뀌었고 noTone의 의미도 다릅니다.",
        "tone의 주파수는 Hz, 지속 시간은 ms입니다. 소리의 높이와 시간을 혼동하지 않아야 합니다. noTone을 바로 이어 호출하면 200ms 전에 소리가 중단될 수 있습니다.",
        "tone의 숫자는 전압 지정이 아니라 주파수와 지속 시간입니다."
      ],
      "source": "7주차+2회+-AIOT기초-강의자료.pptx / 슬라이드 7; 7주차+3회+-AIOT기초-강의자료.pptx / 슬라이드 2, 3",
      "topic": "상태·조도·부저",
      "format": "코드 해석",
      "title": "tone와 noTone",
      "sourceLocations": [
        {
          "file": "7주차+2회+-AIOT기초-강의자료.pptx",
          "slides": [
            7
          ]
        },
        {
          "file": "7주차+3회+-AIOT기초-강의자료.pptx",
          "slides": [
            2,
            3
          ]
        }
      ],
      "codeQuestion": true
    },
    {
      "id": 45,
      "type": "mc",
      "q": "(핵심) Q45. 이 문제에서는 light<=300을 어두움으로 정의한다. 어두울 때 0.2초 간격으로 부저의 켜짐·꺼짐 상태를 바꾸려 한다. (A)~(C)에 들어갈 것은?\n\nunsigned long now = millis();\nif ((A)) {\n  if (now - prevBuzzerMillis >= (B)) {\n    prevBuzzerMillis = now;\n    buzzerState = !buzzerState;\n    if (buzzerState) tone(buzzerPin, 1000);\n    else (C)(buzzerPin);\n  }\n} else {\n  noTone(buzzerPin);\n}",
      "c": [
        "light <= 300 / 200UL / delay",
        "light <= 300 / 200UL / noTone",
        "light <= 300 / 2000UL / noTone",
        "light >= 300 / 200UL / noTone"
      ],
      "a": 1,
      "ex": [
        "delay는 부저 출력 중단 함수가 아닙니다. 꺼짐 상태에서는 noTone이 필요합니다.",
        "0.2초는 200ms입니다. 경과 시간이 찼을 때 상태를 반전시키고 꺼짐 상태에서는 noTone을 호출합니다. 200ms마다 반전하므로 켜짐-꺼짐 한 주기는 400ms입니다.",
        "2000ms는 0.2초가 아니라 2초입니다.",
        "문제에서 어두움의 조건을 light<=300으로 명시했는데 부등호를 반대로 바꾸었습니다."
      ],
      "source": "7주차+3회+-AIOT기초-강의자료.pptx / 슬라이드 3",
      "topic": "상태·조도·부저",
      "format": "코드 빈칸",
      "title": "조도 기반 비차단 경보",
      "sourceLocations": [
        {
          "file": "7주차+3회+-AIOT기초-강의자료.pptx",
          "slides": [
            3
          ]
        }
      ],
      "codeQuestion": true
    }
  ],
  "웹프레임워크(넥사크로)": [
    {
      "id": "NX-F3-01",
      "type": "mc",
      "q": "(핵심) Q1. 컬럼 개수·행 개수·컬럼 ID\nDataset1의 컬럼 수와 현재 행 수를 구하고, 반복문에서 각 컬럼 ID를 확인한다.\n빈칸 【1】 → 【2】 → 【3】에 들어갈 내용의 올바른 조합을 고르시오.",
      "code": "this.btn_1_1_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    var nColCount = this.Dataset1.【1】();\n    var nRowCount = this.Dataset1.【2】();\n    this.txtRtn1.set_value(\"컬럼 개수 : \" + nColCount + \" Row(데이터) 개수 : \" + nRowCount);\n    for (var i = 0; i < nColCount; i++)\n    {\n        var sColID = this.Dataset1.【3】(i);\n        trace(\"col ID = \" + sColID);\n    }\n};",
      "a": 0,
      "ex": [
        "getColCount()는 컬럼 수, getRowCount()는 현재 행 수, getColID(i)는 i번째 컬럼 ID입니다. 컬럼 인덱스는 0부터 시작합니다. 원문의 Datatset1은 나머지 예제와 같은 Dataset1로 통일했습니다.",
        "【1】은 컬럼 수, 【2】는 행 수여야 하는데 두 메서드가 바뀌었습니다.",
        "【3】은 컬럼 ID를 조회하는 자리입니다. getColumn()은 행 인덱스와 컬럼 ID로 값을 읽는 메서드입니다.",
        "컬럼 개수·행 개수·컬럼 ID를 구하는 순서와 맞지 않습니다. getRowType()은 행 상태 조회입니다."
      ],
      "blankCount": 3,
      "columnIds": [],
      "title": "컬럼 개수·행 개수·컬럼 ID",
      "sourceHandler": "btn_1_1_onclick",
      "source": "사용자 제공 이벤트 예제 코드. 요청에 따라 오타·정렬·반올림을 보완한 코드 기준.",
      "referenceUrls": [
        "https://docs.tobesoft.com/reference_guide_nexacro_n_v24_ko/Dataset"
      ],
      "c": [
        "【1】 getColCount\n【2】 getRowCount\n【3】 getColID",
        "【1】 getRowCount\n【2】 getColCount\n【3】 getColID",
        "【1】 getColCount\n【2】 getRowCount\n【3】 getColumn",
        "【1】 getColID\n【2】 getRowType\n【3】 getColCount"
      ],
      "choiceParts": [
        [
          "getColCount",
          "getRowCount",
          "getColID"
        ],
        [
          "getRowCount",
          "getColCount",
          "getColID"
        ],
        [
          "getColCount",
          "getRowCount",
          "getColumn"
        ],
        [
          "getColID",
          "getRowType",
          "getColCount"
        ]
      ],
      "completedCode": "this.btn_1_1_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    var nColCount = this.Dataset1.getColCount();\n    var nRowCount = this.Dataset1.getRowCount();\n    this.txtRtn1.set_value(\"컬럼 개수 : \" + nColCount + \" Row(데이터) 개수 : \" + nRowCount);\n    for (var i = 0; i < nColCount; i++)\n    {\n        var sColID = this.Dataset1.getColID(i);\n        trace(\"col ID = \" + sColID);\n    }\n};",
      "questionFormat": "codeBlankChoice"
    },
    {
      "id": "NX-F3-02",
      "type": "mc",
      "q": "(핵심) Q2. 결과 표시·반복 범위·로그 출력\n개수 결과를 txtRtn1에 표시하고, nColCount개 컬럼을 순회하여 각 ID를 개발 로그로 출력한다.\n빈칸 【1】 → 【2】 → 【3】에 들어갈 내용의 올바른 조합을 고르시오.",
      "code": "this.btn_1_1_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    var nColCount = this.Dataset1.getColCount();\n    var nRowCount = this.Dataset1.getRowCount();\n    this.txtRtn1.【1】(\"컬럼 개수 : \" + nColCount + \" Row(데이터) 개수 : \" + nRowCount);\n    for (var i = 0; i < 【2】; i++)\n    {\n        var sColID = this.Dataset1.getColID(i);\n        【3】(\"col ID = \" + sColID);\n    }\n};",
      "a": 1,
      "ex": [
        "반복 대상은 행이 아닌 컬럼입니다. 반복 상한은 nRowCount가 아니라 nColCount입니다.",
        "set_value()는 value 속성을 지원하는 컴포넌트의 값을 바꿉니다. i < nColCount이므로 0부터 nColCount-1까지 순회합니다. trace()는 결과를 개발 로그로 출력하며, 화면에 값을 표시하는 set_value()와 다릅니다.",
        "txtRtn1에 값을 표시하는 자리는 set_value()입니다. getColumn()은 Dataset 값 조회입니다.",
        "요구한 동작은 개발 로그 출력입니다. 예제의 trace() 대신 alert()를 쓰면 알림창 출력으로 바뀝니다."
      ],
      "blankCount": 3,
      "columnIds": [],
      "title": "결과 표시·반복 범위·로그 출력",
      "sourceHandler": "btn_1_1_onclick",
      "source": "사용자 제공 이벤트 예제 코드. 요청에 따라 오타·정렬·반올림을 보완한 코드 기준.",
      "referenceUrls": [
        "https://docs.tobesoft.com/reference_guide_nexacro_n_v24_ko/Dataset"
      ],
      "c": [
        "【1】 set_value\n【2】 nRowCount\n【3】 trace",
        "【1】 set_value\n【2】 nColCount\n【3】 trace",
        "【1】 getColumn\n【2】 nColCount\n【3】 trace",
        "【1】 set_value\n【2】 nColCount\n【3】 alert"
      ],
      "choiceParts": [
        [
          "set_value",
          "nRowCount",
          "trace"
        ],
        [
          "set_value",
          "nColCount",
          "trace"
        ],
        [
          "getColumn",
          "nColCount",
          "trace"
        ],
        [
          "set_value",
          "nColCount",
          "alert"
        ]
      ],
      "completedCode": "this.btn_1_1_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    var nColCount = this.Dataset1.getColCount();\n    var nRowCount = this.Dataset1.getRowCount();\n    this.txtRtn1.set_value(\"컬럼 개수 : \" + nColCount + \" Row(데이터) 개수 : \" + nRowCount);\n    for (var i = 0; i < nColCount; i++)\n    {\n        var sColID = this.Dataset1.getColID(i);\n        trace(\"col ID = \" + sColID);\n    }\n};",
      "questionFormat": "codeBlankChoice"
    },
    {
      "id": "NX-F3-03",
      "type": "mc",
      "q": "(핵심) Q3. 문자열 컬럼 추가\nDataset1에 COL_CHK라는 문자열(STRING) 타입 컬럼을 추가한다. COL_CHK는 아직 존재하지 않는다.\n빈칸 【1】 → 【2】 → 【3】에 들어갈 내용의 올바른 조합을 고르시오.",
      "code": "this.btn_1_2_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    this.Dataset1.【1】(\"【2】\", \"【3】\");\n};",
      "a": 2,
      "ex": [
        "addRow()는 행 추가이며 COL_CHK 컬럼을 생성하는 메서드가 아닙니다.",
        "요구한 컬럼 타입은 문자열 STRING입니다. INT는 지정한 문자열 타입과 다릅니다.",
        "addColumn(\"COL_CHK\", \"STRING\")으로 컬럼을 추가합니다. 코드에 큰따옴표가 이미 있으므로 보기에는 빈칸에 들어갈 내용만 표시했습니다.",
        "추가하도록 지정한 컬럼 ID는 COL_CHK입니다. FULL_NAME을 추가하는 선택지는 요구와 다릅니다."
      ],
      "blankCount": 3,
      "columnIds": [
        "COL_CHK"
      ],
      "title": "문자열 컬럼 추가",
      "sourceHandler": "btn_1_2_onclick",
      "source": "사용자 제공 이벤트 예제 코드. 요청에 따라 오타·정렬·반올림을 보완한 코드 기준.",
      "referenceUrls": [
        "https://docs.tobesoft.com/reference_guide_nexacro_n_v24_ko/Dataset"
      ],
      "c": [
        "【1】 addRow\n【2】 COL_CHK\n【3】 STRING",
        "【1】 addColumn\n【2】 COL_CHK\n【3】 INT",
        "【1】 addColumn\n【2】 COL_CHK\n【3】 STRING",
        "【1】 addColumn\n【2】 FULL_NAME\n【3】 STRING"
      ],
      "choiceParts": [
        [
          "addRow",
          "COL_CHK",
          "STRING"
        ],
        [
          "addColumn",
          "COL_CHK",
          "INT"
        ],
        [
          "addColumn",
          "COL_CHK",
          "STRING"
        ],
        [
          "addColumn",
          "FULL_NAME",
          "STRING"
        ]
      ],
      "completedCode": "this.btn_1_2_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    this.Dataset1.addColumn(\"COL_CHK\", \"STRING\");\n};",
      "questionFormat": "codeBlankChoice"
    },
    {
      "id": "NX-F3-04",
      "type": "mc",
      "q": "(핵심) Q4. 사번으로 첫 행 찾기\nEMPL_ID가 KR120인 첫 번째 행을 찾아 이름을 표시한다. 해당 사원은 존재한다고 가정한다.\n빈칸 【1】 → 【2】 → 【3】에 들어갈 내용의 올바른 조합을 고르시오.",
      "code": "this.btn_2_1_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    var nRow = this.Dataset1.【1】(\"【2】\", \"【3】\");\n    var sVal = this.Dataset1.getColumn(nRow, \"FULL_NAME\");\n    trace(sVal);\n    this.txtRtn1.set_value(sVal);\n};",
      "a": 3,
      "ex": [
        "이 예제는 컬럼 ID와 값을 받아 첫 행 인덱스를 찾습니다. extractRows()는 조건식으로 인덱스 배열을 구합니다.",
        "사번을 찾는 컬럼은 FULL_NAME이 아니라 EMPL_ID입니다.",
        "요구한 검색값은 KR120입니다. KR040은 다른 사번입니다.",
        "findRow(컬럼 ID, 값)은 처음 일치하는 행 인덱스를 반환합니다. 없으면 -1이므로 실제 프로그램에서는 getColumn() 전에 nRow >= 0인지 확인해야 합니다. 이 문제는 사원이 존재하는 조건입니다."
      ],
      "blankCount": 3,
      "columnIds": [
        "EMPL_ID",
        "FULL_NAME"
      ],
      "title": "사번으로 첫 행 찾기",
      "sourceHandler": "btn_2_1_onclick",
      "source": "사용자 제공 이벤트 예제 코드. 요청에 따라 오타·정렬·반올림을 보완한 코드 기준.",
      "referenceUrls": [
        "https://docs.tobesoft.com/reference_guide_nexacro_n_v24_ko/Dataset"
      ],
      "c": [
        "【1】 extractRows\n【2】 EMPL_ID\n【3】 KR120",
        "【1】 findRow\n【2】 FULL_NAME\n【3】 KR120",
        "【1】 findRow\n【2】 EMPL_ID\n【3】 KR040",
        "【1】 findRow\n【2】 EMPL_ID\n【3】 KR120"
      ],
      "choiceParts": [
        [
          "extractRows",
          "EMPL_ID",
          "KR120"
        ],
        [
          "findRow",
          "FULL_NAME",
          "KR120"
        ],
        [
          "findRow",
          "EMPL_ID",
          "KR040"
        ],
        [
          "findRow",
          "EMPL_ID",
          "KR120"
        ]
      ],
      "completedCode": "this.btn_2_1_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    var nRow = this.Dataset1.findRow(\"EMPL_ID\", \"KR120\");\n    var sVal = this.Dataset1.getColumn(nRow, \"FULL_NAME\");\n    trace(sVal);\n    this.txtRtn1.set_value(sVal);\n};",
      "questionFormat": "codeBlankChoice"
    },
    {
      "id": "NX-F3-05",
      "type": "mc",
      "q": "(핵심) Q5. 검색한 행의 이름 조회\n찾은 행 인덱스 nRow를 사용해 FULL_NAME의 현재값을 조회한다. KR120 사원은 존재한다.\n빈칸 【1】 → 【2】 → 【3】에 들어갈 내용의 올바른 조합을 고르시오.",
      "code": "this.btn_2_1_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    var nRow = this.Dataset1.findRow(\"EMPL_ID\", \"KR120\");\n    var sVal = this.Dataset1.【1】(【2】, \"【3】\");\n    trace(sVal);\n    this.txtRtn1.set_value(sVal);\n};",
      "a": 0,
      "ex": [
        "getColumn(nRow, \"FULL_NAME\")은 findRow()에서 찾은 행의 이름을 읽습니다. 인수 순서는 행 인덱스 → 컬럼 ID입니다. 읽은 값은 trace()로 출력하고 txtRtn1.set_value()로 표시합니다.",
        "요구한 것은 현재값입니다. getOrgColumn()은 변경 전 기준 원본값을 조회합니다.",
        "조회할 값은 사번이 아닌 이름입니다. 컬럼은 FULL_NAME이어야 합니다.",
        "검색 결과인 nRow 자체를 사용해야 합니다. 1을 더하면 검색한 행 다음 위치를 읽게 됩니다."
      ],
      "blankCount": 3,
      "columnIds": [
        "EMPL_ID",
        "FULL_NAME"
      ],
      "title": "검색한 행의 이름 조회",
      "sourceHandler": "btn_2_1_onclick",
      "source": "사용자 제공 이벤트 예제 코드. 요청에 따라 오타·정렬·반올림을 보완한 코드 기준.",
      "referenceUrls": [
        "https://docs.tobesoft.com/reference_guide_nexacro_n_v24_ko/Dataset"
      ],
      "c": [
        "【1】 getColumn\n【2】 nRow\n【3】 FULL_NAME",
        "【1】 getOrgColumn\n【2】 nRow\n【3】 FULL_NAME",
        "【1】 getColumn\n【2】 nRow\n【3】 EMPL_ID",
        "【1】 getColumn\n【2】 nRow + 1\n【3】 FULL_NAME"
      ],
      "choiceParts": [
        [
          "getColumn",
          "nRow",
          "FULL_NAME"
        ],
        [
          "getOrgColumn",
          "nRow",
          "FULL_NAME"
        ],
        [
          "getColumn",
          "nRow",
          "EMPL_ID"
        ],
        [
          "getColumn",
          "nRow + 1",
          "FULL_NAME"
        ]
      ],
      "completedCode": "this.btn_2_1_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    var nRow = this.Dataset1.findRow(\"EMPL_ID\", \"KR120\");\n    var sVal = this.Dataset1.getColumn(nRow, \"FULL_NAME\");\n    trace(sVal);\n    this.txtRtn1.set_value(sVal);\n};",
      "questionFormat": "codeBlankChoice"
    },
    {
      "id": "NX-F3-06",
      "type": "mc",
      "q": "(핵심) Q6. 두 조건을 모두 만족하는 행 찾기\n부서가 K10이고 급여가 6000보다 큰 첫 사원의 이름을 읽는다. 두 조건을 모두 만족하는 행이 존재한다.\n빈칸 【1】 → 【2】 → 【3】에 들어갈 내용의 올바른 조합을 고르시오.",
      "code": "this.btn_2_2_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    var nRow = this.Dataset1.【1】(\"【2】\");\n    var sVal = this.Dataset1.getColumn(nRow, \"【3】\");\n    this.txtRtn1.set_value(sVal);\n};",
      "a": 1,
      "ex": [
        "||는 둘 중 한 조건만 참이어도 일치합니다. 두 조건을 모두 만족하려면 &&가 필요합니다.",
        "findRowExpr()는 문자열 조건식으로 검색합니다. &&는 두 조건을 모두 만족해야 한다는 뜻입니다. 조건식 전체의 큰따옴표는 코드에 있으므로 보기에는 DEPT_CODE == 'K10' && SALARY > 6000을 표시했습니다. 없으면 -1이 반환됩니다.",
        "요구한 급여 조건은 6000보다 큼(>)입니다. 작음(<)으로 바뀌었습니다.",
        "검색한 사원의 이름을 읽어야 하므로 마지막 컬럼은 FULL_NAME입니다. EMPL_ID는 사번입니다."
      ],
      "blankCount": 3,
      "columnIds": [
        "DEPT_CODE",
        "SALARY",
        "FULL_NAME"
      ],
      "title": "두 조건을 모두 만족하는 행 찾기",
      "sourceHandler": "btn_2_2_onclick",
      "source": "사용자 제공 이벤트 예제 코드. 요청에 따라 오타·정렬·반올림을 보완한 코드 기준.",
      "referenceUrls": [
        "https://docs.tobesoft.com/reference_guide_nexacro_n_v24_ko/Dataset"
      ],
      "c": [
        "【1】 findRowExpr\n【2】 DEPT_CODE == 'K10' || SALARY > 6000\n【3】 FULL_NAME",
        "【1】 findRowExpr\n【2】 DEPT_CODE == 'K10' && SALARY > 6000\n【3】 FULL_NAME",
        "【1】 findRowExpr\n【2】 DEPT_CODE == 'K10' && SALARY < 6000\n【3】 FULL_NAME",
        "【1】 findRowExpr\n【2】 DEPT_CODE == 'K10' && SALARY > 6000\n【3】 EMPL_ID"
      ],
      "choiceParts": [
        [
          "findRowExpr",
          "DEPT_CODE == 'K10' || SALARY > 6000",
          "FULL_NAME"
        ],
        [
          "findRowExpr",
          "DEPT_CODE == 'K10' && SALARY > 6000",
          "FULL_NAME"
        ],
        [
          "findRowExpr",
          "DEPT_CODE == 'K10' && SALARY < 6000",
          "FULL_NAME"
        ],
        [
          "findRowExpr",
          "DEPT_CODE == 'K10' && SALARY > 6000",
          "EMPL_ID"
        ]
      ],
      "completedCode": "this.btn_2_2_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    var nRow = this.Dataset1.findRowExpr(\"DEPT_CODE == 'K10' && SALARY > 6000\");\n    var sVal = this.Dataset1.getColumn(nRow, \"FULL_NAME\");\n    this.txtRtn1.set_value(sVal);\n};",
      "questionFormat": "codeBlankChoice"
    },
    {
      "id": "NX-F3-07",
      "type": "mc",
      "q": "(핵심) Q7. 조건에 맞는 모든 행 순회\nK10 부서의 모든 행 인덱스를 배열로 구하고, 배열 원소 수만큼 반복하여 각 이름의 현재값을 읽는다.\n빈칸 【1】 → 【2】 → 【3】에 들어갈 내용의 올바른 조합을 고르시오.",
      "code": "this.btn_2_3_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    var sText = \"\";\n    var arrRow = this.Dataset1.【1】(\"DEPT_CODE == 'K10'\");\n    for (var i = 0; i < arrRow.【2】; i++)\n    {\n        var sValue = this.Dataset1.【3】(arrRow[i], \"FULL_NAME\");\n        sText += sValue + \"\\n\";\n    }\n    this.txtRtn1.set_value(sText);\n};",
      "a": 2,
      "ex": [
        "findRowExpr()는 행 인덱스 하나를 반환합니다. 모든 일치 인덱스를 배열로 받는 extractRows()가 필요합니다.",
        "arrRow는 인덱스 배열이므로 원소 수는 length로 확인합니다. 이 위치는 Dataset 메서드를 호출하는 자리가 아닙니다.",
        "extractRows()는 일치하는 모든 행의 인덱스 배열을 반환합니다. arrRow.length는 그 배열의 길이입니다. 일치 행이 없으면 빈 배열이므로 반복문은 실행되지 않습니다.",
        "이름을 읽는 자리는 getColumn()입니다. setColumn()은 값을 변경하는 메서드입니다."
      ],
      "blankCount": 3,
      "columnIds": [
        "DEPT_CODE",
        "FULL_NAME"
      ],
      "title": "조건에 맞는 모든 행 순회",
      "sourceHandler": "btn_2_3_onclick",
      "source": "사용자 제공 이벤트 예제 코드. 요청에 따라 오타·정렬·반올림을 보완한 코드 기준.",
      "referenceUrls": [
        "https://docs.tobesoft.com/reference_guide_nexacro_n_v24_ko/Dataset"
      ],
      "c": [
        "【1】 findRowExpr\n【2】 length\n【3】 getColumn",
        "【1】 extractRows\n【2】 getRowCount\n【3】 getColumn",
        "【1】 extractRows\n【2】 length\n【3】 getColumn",
        "【1】 extractRows\n【2】 length\n【3】 setColumn"
      ],
      "choiceParts": [
        [
          "findRowExpr",
          "length",
          "getColumn"
        ],
        [
          "extractRows",
          "getRowCount",
          "getColumn"
        ],
        [
          "extractRows",
          "length",
          "getColumn"
        ],
        [
          "extractRows",
          "length",
          "setColumn"
        ]
      ],
      "completedCode": "this.btn_2_3_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    var sText = \"\";\n    var arrRow = this.Dataset1.extractRows(\"DEPT_CODE == 'K10'\");\n    for (var i = 0; i < arrRow.length; i++)\n    {\n        var sValue = this.Dataset1.getColumn(arrRow[i], \"FULL_NAME\");\n        sText += sValue + \"\\n\";\n    }\n    this.txtRtn1.set_value(sText);\n};",
      "questionFormat": "codeBlankChoice"
    },
    {
      "id": "NX-F3-08",
      "type": "mc",
      "q": "(핵심) Q8. 인덱스 배열·문자열 누적·줄바꿈\n추출된 인덱스 배열에서 i번째 원소를 행 인덱스로 사용한다. 이름을 sText 뒤에 차례대로 누적하고, 각 이름 뒤에는 줄바꿈을 넣는다.\n빈칸 【1】 → 【2】 → 【3】에 들어갈 내용의 올바른 조합을 고르시오.",
      "code": "this.btn_2_3_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    var sText = \"\";\n    var arrRow = this.Dataset1.extractRows(\"DEPT_CODE == 'K10'\");\n    for (var i = 0; i < arrRow.length; i++)\n    {\n        var sValue = this.Dataset1.getColumn(【1】, \"FULL_NAME\");\n        sText 【2】 sValue + \"【3】\";\n    }\n    this.txtRtn1.set_value(sText);\n};",
      "a": 3,
      "ex": [
        "i는 반복 횟수이고, 실제 Dataset 행 인덱스는 추출 배열의 원소 arrRow[i]입니다.",
        "=만 사용하면 이전 이름을 덮어씁니다. 이름을 이어 붙이려면 +=가 필요합니다.",
        "\\t는 탭입니다. 한 이름마다 줄바꿈하려면 \\n을 사용합니다.",
        "행 인덱스는 반복 횟수 i가 아니라 arrRow[i]입니다. +=는 기존 문자열 뒤에 덧붙이는 연산입니다. \\n은 줄바꿈 문자 표기입니다. 원문에 주석으로 있던 sValue + sText는 이름의 순서를 뒤집을 수 있어 누적과 같지 않습니다."
      ],
      "blankCount": 3,
      "columnIds": [
        "DEPT_CODE",
        "FULL_NAME"
      ],
      "title": "인덱스 배열·문자열 누적·줄바꿈",
      "sourceHandler": "btn_2_3_onclick",
      "source": "사용자 제공 이벤트 예제 코드. 요청에 따라 오타·정렬·반올림을 보완한 코드 기준.",
      "referenceUrls": [
        "https://docs.tobesoft.com/reference_guide_nexacro_n_v24_ko/Dataset"
      ],
      "c": [
        "【1】 i\n【2】 +=\n【3】 \\n",
        "【1】 arrRow[i]\n【2】 =\n【3】 \\n",
        "【1】 arrRow[i]\n【2】 +=\n【3】 \\t",
        "【1】 arrRow[i]\n【2】 +=\n【3】 \\n"
      ],
      "choiceParts": [
        [
          "i",
          "+=",
          "\\n"
        ],
        [
          "arrRow[i]",
          "=",
          "\\n"
        ],
        [
          "arrRow[i]",
          "+=",
          "\\t"
        ],
        [
          "arrRow[i]",
          "+=",
          "\\n"
        ]
      ],
      "completedCode": "this.btn_2_3_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    var sText = \"\";\n    var arrRow = this.Dataset1.extractRows(\"DEPT_CODE == 'K10'\");\n    for (var i = 0; i < arrRow.length; i++)\n    {\n        var sValue = this.Dataset1.getColumn(arrRow[i], \"FULL_NAME\");\n        sText += sValue + \"\\n\";\n    }\n    this.txtRtn1.set_value(sText);\n};",
      "questionFormat": "codeBlankChoice"
    },
    {
      "id": "NX-F3-09",
      "type": "mc",
      "q": "(핵심) Q9. 성별 조건부 평균\n남성(M)과 여성(W)의 급여 평균을 각각 구한다. 빈칸은 남성 평균을 계산하는 첫 문장에 있다. 예제의 성별 코드는 M/W이다.\n빈칸 【1】 → 【2】 → 【3】에 들어갈 내용의 올바른 조합을 고르시오.",
      "code": "this.btn_3_1_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    var nAvgM = this.Dataset1.【1】(\"【2】\", \"【3】\");\n    var nAvgW = this.Dataset1.getCaseAvg(\"GENDER == 'W'\", \"SALARY\");\n    var nAvgW1 = this.Dataset1.getCaseAvg(\"GENDER == 'W'\", \"SALARY\", 0, -1, false);\n    this.txtRtn1.set_value(\"남성 평균 급여 : \" + nexacro.round(nAvgM, 2)\n        + \"  여성 평균 급여 : \" + nAvgW + \"  test 여성 급여 : \" + nAvgW1);\n};",
      "a": 0,
      "ex": [
        "getCaseAvg(조건식, 대상 컬럼)으로 조건부 평균을 구합니다. 남성은 GENDER == 'M', 여성은 GENDER == 'W'를 사용합니다. 성별 코드는 사용자 예제의 M/W를 그대로 사용했습니다.",
        "nAvgM에는 남성(M)의 평균이 들어가야 합니다. 이 조건은 여성(W)을 선택합니다.",
        "대상은 보너스가 아니라 급여이므로 두 번째 인수는 SALARY입니다.",
        "이 예제의 인수 구성은 조건식과 대상 컬럼을 받는 getCaseAvg()에 해당합니다. getAvg()와 혼동하면 안 됩니다."
      ],
      "blankCount": 3,
      "columnIds": [
        "GENDER",
        "SALARY"
      ],
      "title": "성별 조건부 평균",
      "sourceHandler": "btn_3_1_onclick",
      "source": "사용자 제공 이벤트 예제 코드. 요청에 따라 오타·정렬·반올림을 보완한 코드 기준.",
      "referenceUrls": [
        "https://docs.tobesoft.com/reference_guide_nexacro_n_v24_ko/Dataset"
      ],
      "c": [
        "【1】 getCaseAvg\n【2】 GENDER == 'M'\n【3】 SALARY",
        "【1】 getCaseAvg\n【2】 GENDER == 'W'\n【3】 SALARY",
        "【1】 getCaseAvg\n【2】 GENDER == 'M'\n【3】 BONUS",
        "【1】 getAvg\n【2】 GENDER == 'M'\n【3】 SALARY"
      ],
      "choiceParts": [
        [
          "getCaseAvg",
          "GENDER == 'M'",
          "SALARY"
        ],
        [
          "getCaseAvg",
          "GENDER == 'W'",
          "SALARY"
        ],
        [
          "getCaseAvg",
          "GENDER == 'M'",
          "BONUS"
        ],
        [
          "getAvg",
          "GENDER == 'M'",
          "SALARY"
        ]
      ],
      "completedCode": "this.btn_3_1_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    var nAvgM = this.Dataset1.getCaseAvg(\"GENDER == 'M'\", \"SALARY\");\n    var nAvgW = this.Dataset1.getCaseAvg(\"GENDER == 'W'\", \"SALARY\");\n    var nAvgW1 = this.Dataset1.getCaseAvg(\"GENDER == 'W'\", \"SALARY\", 0, -1, false);\n    this.txtRtn1.set_value(\"남성 평균 급여 : \" + nexacro.round(nAvgM, 2)\n        + \"  여성 평균 급여 : \" + nAvgW + \"  test 여성 급여 : \" + nAvgW1);\n};",
      "questionFormat": "codeBlankChoice"
    },
    {
      "id": "NX-F3-10",
      "type": "mc",
      "q": "(핵심) Q10. 평균의 범위와 결측값 포함\n여성 급여 평균을 첫 행부터 마지막 행까지 계산하되, 결측값이 있는 대상 행도 평균 계산 개수에 포함한다.\n빈칸 【1】 → 【2】 → 【3】에 들어갈 내용의 올바른 조합을 고르시오.",
      "code": "this.btn_3_1_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    var nAvgM = this.Dataset1.getCaseAvg(\"GENDER == 'M'\", \"SALARY\");\n    var nAvgW = this.Dataset1.getCaseAvg(\"GENDER == 'W'\", \"SALARY\");\n    var nAvgW1 = this.Dataset1.getCaseAvg(\"GENDER == 'W'\", \"SALARY\", 【1】, 【2】, 【3】);\n    this.txtRtn1.set_value(\"남성 평균 급여 : \" + nexacro.round(nAvgM, 2)\n        + \"  여성 평균 급여 : \" + nAvgW + \"  test 여성 급여 : \" + nAvgW1);\n};",
      "a": 1,
      "ex": [
        "시작 인덱스 1은 두 번째 행입니다. 첫 행부터 계산하려면 0이어야 합니다.",
        "0은 첫 행, 끝 인수 -1은 마지막 행까지, false는 결측값이 있는 조건 일치 행도 평균 분모에 포함한다는 뜻입니다. true 또는 생략 시 결측값은 제외됩니다. 일반 끝 인덱스는 포함하지 않아 0, 5라면 0~4행입니다. 실제 데이터 값을 0으로 덮어쓰는 것은 아닙니다.",
        "끝 인수 0은 마지막 행까지를 뜻하지 않습니다. 예제에서 끝까지 계산하는 특수값은 -1입니다.",
        "마지막 true는 결측값을 계산 개수에서 제외합니다. 문제는 해당 행도 개수에 포함하도록 요구합니다."
      ],
      "blankCount": 3,
      "columnIds": [
        "GENDER",
        "SALARY"
      ],
      "title": "평균의 범위와 결측값 포함",
      "sourceHandler": "btn_3_1_onclick",
      "source": "사용자 제공 이벤트 예제 코드. 요청에 따라 오타·정렬·반올림을 보완한 코드 기준.",
      "referenceUrls": [
        "https://docs.tobesoft.com/reference_guide_nexacro_n_v24_ko/Dataset"
      ],
      "c": [
        "【1】 1\n【2】 -1\n【3】 false",
        "【1】 0\n【2】 -1\n【3】 false",
        "【1】 0\n【2】 0\n【3】 false",
        "【1】 0\n【2】 -1\n【3】 true"
      ],
      "choiceParts": [
        [
          "1",
          "-1",
          "false"
        ],
        [
          "0",
          "-1",
          "false"
        ],
        [
          "0",
          "0",
          "false"
        ],
        [
          "0",
          "-1",
          "true"
        ]
      ],
      "completedCode": "this.btn_3_1_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    var nAvgM = this.Dataset1.getCaseAvg(\"GENDER == 'M'\", \"SALARY\");\n    var nAvgW = this.Dataset1.getCaseAvg(\"GENDER == 'W'\", \"SALARY\");\n    var nAvgW1 = this.Dataset1.getCaseAvg(\"GENDER == 'W'\", \"SALARY\", 0, -1, false);\n    this.txtRtn1.set_value(\"남성 평균 급여 : \" + nexacro.round(nAvgM, 2)\n        + \"  여성 평균 급여 : \" + nAvgW + \"  test 여성 급여 : \" + nAvgW1);\n};",
      "questionFormat": "codeBlankChoice"
    },
    {
      "id": "NX-F3-11",
      "type": "mc",
      "q": "(핵심) Q11. 소수 둘째 자리까지 반올림\n남성 평균 급여 nAvgM을 소수 둘째 자리까지 반올림해 표시한다. 앞서 보완한 자릿수 지정 반올림 함수를 사용한다.\n빈칸 【1】 → 【2】 → 【3】에 들어갈 내용의 올바른 조합을 고르시오.",
      "code": "this.btn_3_1_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    var nAvgM = this.Dataset1.getCaseAvg(\"GENDER == 'M'\", \"SALARY\");\n    var nAvgW = this.Dataset1.getCaseAvg(\"GENDER == 'W'\", \"SALARY\");\n    var nAvgW1 = this.Dataset1.getCaseAvg(\"GENDER == 'W'\", \"SALARY\", 0, -1, false);\n    this.txtRtn1.set_value(\"남성 평균 급여 : \" + 【1】(【2】, 【3】)\n        + \"  여성 평균 급여 : \" + nAvgW + \"  test 여성 급여 : \" + nAvgW1);\n};",
      "a": 2,
      "ex": [
        "앞서 보완한 예제에서는 자릿수 지정 반올림에 nexacro.round()를 사용합니다. Math.round()의 두 번째 인수로 소수 자릿수를 정하지 않습니다.",
        "반올림할 값은 남성 평균 nAvgM입니다. nAvgW는 여성 평균 변수입니다.",
        "자릿수 지정 반올림은 nexacro.round(nAvgM, 2)입니다. 원문의 Math.round(nAvgM, 2)는 표준 Math.round()에서 소수 자릿수 지정이 되지 않으므로 보완했습니다. 반환값은 숫자이며 항상 소수점 두 자리를 문자열로 표시하는 기능은 아닙니다.",
        "자릿수 0은 정수 자리 반올림입니다. 소수 둘째 자리까지 남기는 인수는 2입니다."
      ],
      "blankCount": 3,
      "columnIds": [
        "GENDER",
        "SALARY"
      ],
      "title": "소수 둘째 자리까지 반올림",
      "sourceHandler": "btn_3_1_onclick",
      "source": "사용자 제공 이벤트 예제 코드. 요청에 따라 오타·정렬·반올림을 보완한 코드 기준.",
      "referenceUrls": [
        "https://docs.tobesoft.com/reference_guide_nexacro_n_v24_ko/Dataset",
        "https://docs.tobesoft.com/reference_guide_nexacro_n_v24_ko/NexacroAPI"
      ],
      "c": [
        "【1】 Math.round\n【2】 nAvgM\n【3】 2",
        "【1】 nexacro.round\n【2】 nAvgW\n【3】 2",
        "【1】 nexacro.round\n【2】 nAvgM\n【3】 2",
        "【1】 nexacro.round\n【2】 nAvgM\n【3】 0"
      ],
      "choiceParts": [
        [
          "Math.round",
          "nAvgM",
          "2"
        ],
        [
          "nexacro.round",
          "nAvgW",
          "2"
        ],
        [
          "nexacro.round",
          "nAvgM",
          "2"
        ],
        [
          "nexacro.round",
          "nAvgM",
          "0"
        ]
      ],
      "completedCode": "this.btn_3_1_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    var nAvgM = this.Dataset1.getCaseAvg(\"GENDER == 'M'\", \"SALARY\");\n    var nAvgW = this.Dataset1.getCaseAvg(\"GENDER == 'W'\", \"SALARY\");\n    var nAvgW1 = this.Dataset1.getCaseAvg(\"GENDER == 'W'\", \"SALARY\", 0, -1, false);\n    this.txtRtn1.set_value(\"남성 평균 급여 : \" + nexacro.round(nAvgM, 2)\n        + \"  여성 평균 급여 : \" + nAvgW + \"  test 여성 급여 : \" + nAvgW1);\n};",
      "questionFormat": "codeBlankChoice"
    },
    {
      "id": "NX-F3-12",
      "type": "mc",
      "q": "(핵심) Q12. 급여와 보너스 합계의 평균\n각 행의 SALARY와 BONUS를 더한 결과들의 평균을 구한다.\n빈칸 【1】 → 【2】 → 【3】에 들어갈 내용의 올바른 조합을 고르시오.",
      "code": "this.btn_3_2_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    var nAvg = this.Dataset1.【1】(\"【2】 + 【3】\");\n    this.txtRtn1.set_value(\"보너스 + 급여의 평균 데이터 : \" + nAvg);\n};",
      "a": 3,
      "ex": [
        "이 호출은 조건식 없이 계산식 하나를 받습니다. 계산식 평균은 getAvg()로 구합니다.",
        "급여를 두 번 더하는 식이 됩니다. 요구한 식은 SALARY + BONUS입니다.",
        "보너스를 두 번 더하는 식이 됩니다. 요구한 식은 SALARY + BONUS입니다.",
        "getAvg(\"SALARY + BONUS\")는 각 행에 수식을 적용한 다음 그 결과의 평균을 계산합니다. 특정 조건이 필요한 getCaseAvg()와 구분합니다."
      ],
      "blankCount": 3,
      "columnIds": [
        "SALARY",
        "BONUS"
      ],
      "title": "급여와 보너스 합계의 평균",
      "sourceHandler": "btn_3_2_onclick",
      "source": "사용자 제공 이벤트 예제 코드. 요청에 따라 오타·정렬·반올림을 보완한 코드 기준.",
      "referenceUrls": [
        "https://docs.tobesoft.com/reference_guide_nexacro_n_v24_ko/Dataset"
      ],
      "c": [
        "【1】 getCaseAvg\n【2】 SALARY\n【3】 BONUS",
        "【1】 getAvg\n【2】 SALARY\n【3】 SALARY",
        "【1】 getAvg\n【2】 BONUS\n【3】 BONUS",
        "【1】 getAvg\n【2】 SALARY\n【3】 BONUS"
      ],
      "choiceParts": [
        [
          "getCaseAvg",
          "SALARY",
          "BONUS"
        ],
        [
          "getAvg",
          "SALARY",
          "SALARY"
        ],
        [
          "getAvg",
          "BONUS",
          "BONUS"
        ],
        [
          "getAvg",
          "SALARY",
          "BONUS"
        ]
      ],
      "completedCode": "this.btn_3_2_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    var nAvg = this.Dataset1.getAvg(\"SALARY + BONUS\");\n    this.txtRtn1.set_value(\"보너스 + 급여의 평균 데이터 : \" + nAvg);\n};",
      "questionFormat": "codeBlankChoice"
    },
    {
      "id": "NX-F3-13",
      "type": "mc",
      "q": "(핵심) Q13. 입사일 내림차순 정렬\nHIRE_DATE 기준으로 내림차순 정렬한다. 보기는 메서드 이름 → 정렬 문자 → 내림차순 부호 순서이다.\n빈칸 【1】 → 【2】 → 【3】에 들어갈 내용의 올바른 조합을 고르시오.",
      "code": "this.btn_3_3_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    this.Dataset1.【1】(\"【2】:【3】HIRE_DATE\");\n};",
      "a": 0,
      "ex": [
        "올바른 keystring은 \"S:-HIRE_DATE\"입니다. 원문의 \"-S:HIRE_DATE\"를 수정했습니다. S는 정렬, 컬럼 앞 -는 내림차순입니다. 오름차순은 \"S:+HIRE_DATE\" 또는 \"S:HIRE_DATE\"입니다.",
        "컬럼 앞의 +는 오름차순입니다. 내림차순은 -입니다.",
        "이 조합은 원문에서 수정한 -S:HIRE_DATE가 됩니다. -는 S 앞이 아니라 컬럼 앞에 둡니다.",
        "filter()는 표시 조건을 설정하는 메서드입니다. 정렬 keystring을 설정하는 set_keystring()이 필요합니다."
      ],
      "blankCount": 3,
      "columnIds": [
        "HIRE_DATE"
      ],
      "title": "입사일 내림차순 정렬",
      "sourceHandler": "btn_3_3_onclick",
      "source": "사용자 제공 이벤트 예제 코드. 요청에 따라 오타·정렬·반올림을 보완한 코드 기준.",
      "referenceUrls": [
        "https://docs.tobesoft.com/reference_guide_nexacro_n_v24_ko/Dataset"
      ],
      "c": [
        "【1】 set_keystring\n【2】 S\n【3】 -",
        "【1】 set_keystring\n【2】 S\n【3】 +",
        "【1】 set_keystring\n【2】 -S\n【3】 (부호 없음)",
        "【1】 filter\n【2】 S\n【3】 -"
      ],
      "choiceParts": [
        [
          "set_keystring",
          "S",
          "-"
        ],
        [
          "set_keystring",
          "S",
          "+"
        ],
        [
          "set_keystring",
          "-S",
          ""
        ],
        [
          "filter",
          "S",
          "-"
        ]
      ],
      "completedCode": "this.btn_3_3_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    this.Dataset1.set_keystring(\"S:-HIRE_DATE\");\n};",
      "questionFormat": "codeBlankChoice"
    },
    {
      "id": "NX-F3-14",
      "type": "mc",
      "q": "(핵심) Q14. 맨 앞에 새 행 삽입 후 상태 확인\n기존 행이 있는 Dataset4의 맨 앞에 새 행을 삽입하고, 반환된 인덱스로 그 행의 상태를 확인한다. 삽입은 성공하며 updatecontrol=true이다.\n빈칸 【1】 → 【2】 → 【3】에 들어갈 내용의 올바른 조합을 고르시오.",
      "code": "this.btn_4_1_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    var nRow = this.Dataset4.【1】(【2】);\n    var nType = this.Dataset4.【3】(nRow);\n    this.txtRtn2.set_value(\"Insert RowType : \" + nType);\n};",
      "a": 1,
      "ex": [
        "1은 두 번째 위치입니다. 맨 앞 삽입은 insertRow(0)입니다.",
        "insertRow(0)는 첫 위치에 행을 삽입하고 새 행 인덱스를 반환합니다. updatecontrol=true이며 삽입에 성공하면 getRowType(nRow)는 INSERT(2)입니다. NORMAL은 1, UPDATE는 4입니다.",
        "예제는 위치를 지정하는 insertRow(0)를 사용합니다. addRow()와 위치 지정 삽입은 구분해야 합니다.",
        "삽입한 개별 행의 상태를 읽어야 합니다. getRowCount()는 현재 행 개수입니다."
      ],
      "blankCount": 3,
      "columnIds": [],
      "title": "맨 앞에 새 행 삽입 후 상태 확인",
      "sourceHandler": "btn_4_1_onclick",
      "source": "사용자 제공 이벤트 예제 코드. 요청에 따라 오타·정렬·반올림을 보완한 코드 기준.",
      "referenceUrls": [
        "https://docs.tobesoft.com/reference_guide_nexacro_n_v24_ko/Dataset"
      ],
      "c": [
        "【1】 insertRow\n【2】 1\n【3】 getRowType",
        "【1】 insertRow\n【2】 0\n【3】 getRowType",
        "【1】 addRow\n【2】 0\n【3】 getRowType",
        "【1】 insertRow\n【2】 0\n【3】 getRowCount"
      ],
      "choiceParts": [
        [
          "insertRow",
          "1",
          "getRowType"
        ],
        [
          "insertRow",
          "0",
          "getRowType"
        ],
        [
          "addRow",
          "0",
          "getRowType"
        ],
        [
          "insertRow",
          "0",
          "getRowCount"
        ]
      ],
      "completedCode": "this.btn_4_1_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    var nRow = this.Dataset4.insertRow(0);\n    var nType = this.Dataset4.getRowType(nRow);\n    this.txtRtn2.set_value(\"Insert RowType : \" + nType);\n};",
      "questionFormat": "codeBlankChoice"
    },
    {
      "id": "NX-F3-15",
      "type": "mc",
      "q": "(핵심) Q15. 기존 행의 이름 수정\nDataset4의 인덱스 1인 행에서 FULL_NAME을 Nexacro로 변경한다. 해당 행은 NORMAL이고 원래 이름은 다른 값이며 updatecontrol=true이다.\n빈칸 【1】 → 【2】 → 【3】에 들어갈 내용의 올바른 조합을 고르시오.",
      "code": "this.btn_4_2_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    this.Dataset4.【1】(1, \"【2】\", \"【3】\");\n    var nType = this.Dataset4.getRowType(1);\n    this.txtRtn2.set_value(\"Update RowType : \" + nType);\n};",
      "a": 2,
      "ex": [
        "getColumn()은 조회 메서드입니다. 값을 변경하려면 setColumn()을 호출해야 합니다.",
        "변경 대상은 사번 컬럼이 아니라 이름 컬럼 FULL_NAME입니다.",
        "setColumn(1, \"FULL_NAME\", \"Nexacro\")로 두 번째 행의 값을 바꿉니다. 지정한 조건에서는 getRowType(1)이 UPDATE(4)입니다. 새로 삽입한 INSERT 행의 값을 수정했다고 반드시 UPDATE로 바뀌는 것은 아닙니다.",
        "문제에 지정된 값은 대문자 N으로 시작하는 Nexacro입니다. 문자열값의 대소문자가 다릅니다."
      ],
      "blankCount": 3,
      "columnIds": [
        "FULL_NAME"
      ],
      "title": "기존 행의 이름 수정",
      "sourceHandler": "btn_4_2_onclick",
      "source": "사용자 제공 이벤트 예제 코드. 요청에 따라 오타·정렬·반올림을 보완한 코드 기준.",
      "referenceUrls": [
        "https://docs.tobesoft.com/reference_guide_nexacro_n_v24_ko/Dataset"
      ],
      "c": [
        "【1】 getColumn\n【2】 FULL_NAME\n【3】 Nexacro",
        "【1】 setColumn\n【2】 EMPL_ID\n【3】 Nexacro",
        "【1】 setColumn\n【2】 FULL_NAME\n【3】 Nexacro",
        "【1】 setColumn\n【2】 FULL_NAME\n【3】 nexacro"
      ],
      "choiceParts": [
        [
          "getColumn",
          "FULL_NAME",
          "Nexacro"
        ],
        [
          "setColumn",
          "EMPL_ID",
          "Nexacro"
        ],
        [
          "setColumn",
          "FULL_NAME",
          "Nexacro"
        ],
        [
          "setColumn",
          "FULL_NAME",
          "nexacro"
        ]
      ],
      "completedCode": "this.btn_4_2_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    this.Dataset4.setColumn(1, \"FULL_NAME\", \"Nexacro\");\n    var nType = this.Dataset4.getRowType(1);\n    this.txtRtn2.set_value(\"Update RowType : \" + nType);\n};",
      "questionFormat": "codeBlankChoice"
    },
    {
      "id": "NX-F3-16",
      "type": "mc",
      "q": "(핵심) Q16. 현재값과 원본값 비교\n기존 행의 수정 후 현재 이름과 변경 전 기준 원본 이름을 각각 조회한다. 인덱스 1은 원본이 있는 기존 행이다.\n빈칸 【1】 → 【2】 → 【3】에 들어갈 내용의 올바른 조합을 고르시오.",
      "code": "this.btn_4_3_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    var sCurData = this.Dataset4.【1】(1, \"FULL_NAME\");\n    var sOrgData = this.Dataset4.【2】(1, \"【3】\");\n    this.txtRtn2.set_value(\"sCurData : \" + sCurData + \"   sOrgData : \" + sOrgData);\n};",
      "a": 3,
      "ex": [
        "현재값과 원본값을 조회하는 메서드 순서가 반대입니다.",
        "두 변수에 모두 현재값을 읽게 됩니다. 두 번째는 getOrgColumn()이어야 합니다.",
        "비교할 원본값도 이름 컬럼 FULL_NAME에서 읽어야 합니다. 사번 컬럼을 읽는 선택지는 요구와 다릅니다.",
        "getColumn()은 현재값, getOrgColumn()은 변경 전 기준 원본값입니다. 여기서 원본은 곧바로 이전에 setColumn()했던 값 하나를 뜻하지 않습니다. 새로 삽입한 행에는 기존 원본 행이 없다는 점도 구분합니다."
      ],
      "blankCount": 3,
      "columnIds": [
        "FULL_NAME"
      ],
      "title": "현재값과 원본값 비교",
      "sourceHandler": "btn_4_3_onclick",
      "source": "사용자 제공 이벤트 예제 코드. 요청에 따라 오타·정렬·반올림을 보완한 코드 기준.",
      "referenceUrls": [
        "https://docs.tobesoft.com/reference_guide_nexacro_n_v24_ko/Dataset"
      ],
      "c": [
        "【1】 getOrgColumn\n【2】 getColumn\n【3】 FULL_NAME",
        "【1】 getColumn\n【2】 getColumn\n【3】 FULL_NAME",
        "【1】 getColumn\n【2】 getOrgColumn\n【3】 EMPL_ID",
        "【1】 getColumn\n【2】 getOrgColumn\n【3】 FULL_NAME"
      ],
      "choiceParts": [
        [
          "getOrgColumn",
          "getColumn",
          "FULL_NAME"
        ],
        [
          "getColumn",
          "getColumn",
          "FULL_NAME"
        ],
        [
          "getColumn",
          "getOrgColumn",
          "EMPL_ID"
        ],
        [
          "getColumn",
          "getOrgColumn",
          "FULL_NAME"
        ]
      ],
      "completedCode": "this.btn_4_3_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    var sCurData = this.Dataset4.getColumn(1, \"FULL_NAME\");\n    var sOrgData = this.Dataset4.getOrgColumn(1, \"FULL_NAME\");\n    this.txtRtn2.set_value(\"sCurData : \" + sCurData + \"   sOrgData : \" + sOrgData);\n};",
      "questionFormat": "codeBlankChoice"
    },
    {
      "id": "NX-F3-17",
      "type": "mc",
      "q": "(핵심) Q17. 여러 행 삭제와 삭제 정보 조회\n인덱스 3·4·5의 기존 행을 삭제하고, 삭제 목록의 개수와 0번 항목의 이름을 읽는다. 세 행이 존재하며 삭제 정보가 보관되는 기본 상태이다.\n빈칸 【1】 → 【2】 → 【3】에 들어갈 내용의 올바른 조합을 고르시오.",
      "code": "this.btn_4_4_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    var arrRow = [3, 4, 5];\n    this.Dataset4.【1】(arrRow);\n    var nDelCnt = this.Dataset4.【2】();\n    var sDelData = this.Dataset4.【3】(0, \"FULL_NAME\");\n    this.txtRtn2.set_value(\"Del Count = \" + nDelCnt + \"  Del Data = \" + sDelData);\n};",
      "a": 0,
      "ex": [
        "deleteMultiRows()에 삭제 대상 인덱스 배열을 전달합니다. getDeletedRowCount()는 보관된 삭제 행 수, getDeletedColumn()은 삭제 목록의 값을 읽습니다. 신규 INSERT 행을 확정 전 삭제한 것은 일반적으로 삭제 목록에 남지 않으므로 기존 행 삭제와 구분해야 합니다.",
        "삭제 목록의 개수를 구하는 자리에 현재 행 개수 조회가 들어갔습니다. getDeletedRowCount()가 필요합니다.",
        "삭제 목록의 값은 getDeletedColumn()으로 조회합니다. getColumn()은 현재 Dataset 행을 조회합니다.",
        "extractRows()는 조건에 맞는 인덱스 배열 조회이며, 전달한 행들을 삭제하는 메서드가 아닙니다."
      ],
      "blankCount": 3,
      "columnIds": [
        "FULL_NAME"
      ],
      "title": "여러 행 삭제와 삭제 정보 조회",
      "sourceHandler": "btn_4_4_onclick",
      "source": "사용자 제공 이벤트 예제 코드. 요청에 따라 오타·정렬·반올림을 보완한 코드 기준.",
      "referenceUrls": [
        "https://docs.tobesoft.com/reference_guide_nexacro_n_v24_ko/Dataset"
      ],
      "c": [
        "【1】 deleteMultiRows\n【2】 getDeletedRowCount\n【3】 getDeletedColumn",
        "【1】 deleteMultiRows\n【2】 getRowCount\n【3】 getDeletedColumn",
        "【1】 deleteMultiRows\n【2】 getDeletedRowCount\n【3】 getColumn",
        "【1】 extractRows\n【2】 getDeletedRowCount\n【3】 getDeletedColumn"
      ],
      "choiceParts": [
        [
          "deleteMultiRows",
          "getDeletedRowCount",
          "getDeletedColumn"
        ],
        [
          "deleteMultiRows",
          "getRowCount",
          "getDeletedColumn"
        ],
        [
          "deleteMultiRows",
          "getDeletedRowCount",
          "getColumn"
        ],
        [
          "extractRows",
          "getDeletedRowCount",
          "getDeletedColumn"
        ]
      ],
      "completedCode": "this.btn_4_4_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    var arrRow = [3, 4, 5];\n    this.Dataset4.deleteMultiRows(arrRow);\n    var nDelCnt = this.Dataset4.getDeletedRowCount();\n    var sDelData = this.Dataset4.getDeletedColumn(0, \"FULL_NAME\");\n    this.txtRtn2.set_value(\"Del Count = \" + nDelCnt + \"  Del Data = \" + sDelData);\n};",
      "questionFormat": "codeBlankChoice"
    },
    {
      "id": "NX-F3-18",
      "type": "mc",
      "q": "(핵심) Q18. 삭제 인덱스와 삭제 목록 인덱스\n현재 행 인덱스 3·4·5를 삭제하고, 삭제 목록의 인덱스 0에서 FULL_NAME을 조회한다. 배열의 대괄호는 코드에 이미 있다.\n빈칸 【1】 → 【2】 → 【3】에 들어갈 내용의 올바른 조합을 고르시오.",
      "code": "this.btn_4_4_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    var arrRow = [【1】];\n    this.Dataset4.deleteMultiRows(arrRow);\n    var nDelCnt = this.Dataset4.getDeletedRowCount();\n    var sDelData = this.Dataset4.getDeletedColumn(【2】, \"【3】\");\n    this.txtRtn2.set_value(\"Del Count = \" + nDelCnt + \"  Del Data = \" + sDelData);\n};",
      "a": 1,
      "ex": [
        "문제에서 지정한 현재 행 인덱스는 3·4·5입니다. 인덱스를 1씩 줄이면 다른 행을 삭제합니다.",
        "인덱스 3·4·5는 네 번째·다섯 번째·여섯 번째 행입니다. getDeletedColumn(0, \"FULL_NAME\")의 0은 삭제 목록 내부 인덱스로, 항상 가장 최근에 삭제한 행을 뜻하지 않습니다.",
        "요구한 삭제 목록 인덱스는 0입니다. 1은 삭제 목록의 두 번째 항목입니다.",
        "조회할 삭제 데이터는 이름 FULL_NAME입니다. EMPL_ID는 사번입니다."
      ],
      "blankCount": 3,
      "columnIds": [
        "FULL_NAME"
      ],
      "title": "삭제 인덱스와 삭제 목록 인덱스",
      "sourceHandler": "btn_4_4_onclick",
      "source": "사용자 제공 이벤트 예제 코드. 요청에 따라 오타·정렬·반올림을 보완한 코드 기준.",
      "referenceUrls": [
        "https://docs.tobesoft.com/reference_guide_nexacro_n_v24_ko/Dataset"
      ],
      "c": [
        "【1】 2, 3, 4\n【2】 0\n【3】 FULL_NAME",
        "【1】 3, 4, 5\n【2】 0\n【3】 FULL_NAME",
        "【1】 3, 4, 5\n【2】 1\n【3】 FULL_NAME",
        "【1】 3, 4, 5\n【2】 0\n【3】 EMPL_ID"
      ],
      "choiceParts": [
        [
          "2, 3, 4",
          "0",
          "FULL_NAME"
        ],
        [
          "3, 4, 5",
          "0",
          "FULL_NAME"
        ],
        [
          "3, 4, 5",
          "1",
          "FULL_NAME"
        ],
        [
          "3, 4, 5",
          "0",
          "EMPL_ID"
        ]
      ],
      "completedCode": "this.btn_4_4_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    var arrRow = [3, 4, 5];\n    this.Dataset4.deleteMultiRows(arrRow);\n    var nDelCnt = this.Dataset4.getDeletedRowCount();\n    var sDelData = this.Dataset4.getDeletedColumn(0, \"FULL_NAME\");\n    this.txtRtn2.set_value(\"Del Count = \" + nDelCnt + \"  Del Data = \" + sDelData);\n};",
      "questionFormat": "codeBlankChoice"
    },
    {
      "id": "NX-F3-19",
      "type": "mc",
      "q": "(핵심) Q19. Dataset 전체 복사와 Grid 포맷 생성\nDataset4의 데이터를 Dataset5에 복사하고 Grid5 포맷을 생성한다. Grid5는 이미 Dataset5에 바인딩되어 있다.\n빈칸 【1】 → 【2】 → 【3】에 들어갈 내용의 올바른 조합을 고르시오.",
      "code": "this.btn_5_1_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    this.Dataset5.【1】(this.【2】);\n    this.Grid5.【3】();\n    this.Grid5.setRealRowSize(-1, 32);\n    this.Grid5.setRealRowSize(0, 32);\n};",
      "a": 2,
      "ex": [
        "이 위치는 Dataset 전체 데이터를 복사하는 copyData()입니다. copyRow()는 대상행·원본객체·원본행 인수가 필요합니다.",
        "요구한 복사 원본은 Dataset4입니다. Dataset5를 인수로 쓰면 원본 지정이 달라집니다.",
        "Dataset5.copyData(Dataset4)는 데이터 자체를 대상 Dataset5에 복사합니다. createFormat()은 바인딩된 Dataset을 기준으로 Grid 표시 포맷을 만듭니다. 이미 적절한 Grid 포맷이 있으면 복사만을 위해 매번 생성할 필요는 없습니다.",
        "인수 없이 Grid 포맷을 생성하는 자리는 createFormat()입니다. setRealRowSize()는 행 높이 설정입니다."
      ],
      "blankCount": 3,
      "columnIds": [],
      "title": "Dataset 전체 복사와 Grid 포맷 생성",
      "sourceHandler": "btn_5_1_onclick",
      "source": "사용자 제공 이벤트 예제 코드. 요청에 따라 오타·정렬·반올림을 보완한 코드 기준.",
      "referenceUrls": [
        "https://docs.tobesoft.com/reference_guide_nexacro_n_v24_ko/Dataset",
        "https://docs.tobesoft.com/reference_guide_nexacro_n_v24_ko/Grid"
      ],
      "c": [
        "【1】 copyRow\n【2】 Dataset4\n【3】 createFormat",
        "【1】 copyData\n【2】 Dataset5\n【3】 createFormat",
        "【1】 copyData\n【2】 Dataset4\n【3】 createFormat",
        "【1】 copyData\n【2】 Dataset4\n【3】 setRealRowSize"
      ],
      "choiceParts": [
        [
          "copyRow",
          "Dataset4",
          "createFormat"
        ],
        [
          "copyData",
          "Dataset5",
          "createFormat"
        ],
        [
          "copyData",
          "Dataset4",
          "createFormat"
        ],
        [
          "copyData",
          "Dataset4",
          "setRealRowSize"
        ]
      ],
      "completedCode": "this.btn_5_1_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    this.Dataset5.copyData(this.Dataset4);\n    this.Grid5.createFormat();\n    this.Grid5.setRealRowSize(-1, 32);\n    this.Grid5.setRealRowSize(0, 32);\n};",
      "questionFormat": "codeBlankChoice"
    },
    {
      "id": "NX-F3-20",
      "type": "mc",
      "q": "(핵심) Q20. Grid 헤더와 본문 행 높이\n첫 번째 높이 설정 호출에서 Head를, 두 번째 높이 설정 호출에서 Body 0번 행을 지정하여 각각 32px로 설정한다. 뒤쪽 선택 인수는 생략한다.\n빈칸 【1】 → 【2】 → 【3】에 들어갈 내용의 올바른 조합을 고르시오.",
      "code": "this.btn_5_1_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    this.Dataset5.copyData(this.Dataset4);\n    this.Grid5.createFormat();\n    this.Grid5.【1】(【2】, 32);\n    this.Grid5.setRealRowSize(【3】, 32);\n};",
      "a": 3,
      "ex": [
        "Head 지정값 -1과 Body 첫 행 인덱스 0의 순서가 바뀌었습니다.",
        "createFormat()은 포맷 생성입니다. 행 위치와 높이로 크기를 지정하는 메서드는 setRealRowSize()입니다.",
        "Body의 첫 행 인덱스는 0입니다. 1은 두 번째 행을 지정합니다.",
        "Grid.setRealRowSize()의 기본 bBody=true에서 -1은 Head, 0은 첫 Body 행입니다. 높이 단위는 px입니다. extendsizetype=\"none\"이면 Body의 높이 변경이 모든 Body 행에 적용됩니다. Dataset의 메서드가 아닙니다."
      ],
      "blankCount": 3,
      "columnIds": [],
      "title": "Grid 헤더와 본문 행 높이",
      "sourceHandler": "btn_5_1_onclick",
      "source": "사용자 제공 이벤트 예제 코드. 요청에 따라 오타·정렬·반올림을 보완한 코드 기준.",
      "referenceUrls": [
        "https://docs.tobesoft.com/reference_guide_nexacro_n_v24_ko/Grid"
      ],
      "c": [
        "【1】 setRealRowSize\n【2】 0\n【3】 -1",
        "【1】 createFormat\n【2】 -1\n【3】 0",
        "【1】 setRealRowSize\n【2】 -1\n【3】 1",
        "【1】 setRealRowSize\n【2】 -1\n【3】 0"
      ],
      "choiceParts": [
        [
          "setRealRowSize",
          "0",
          "-1"
        ],
        [
          "createFormat",
          "-1",
          "0"
        ],
        [
          "setRealRowSize",
          "-1",
          "1"
        ],
        [
          "setRealRowSize",
          "-1",
          "0"
        ]
      ],
      "completedCode": "this.btn_5_1_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    this.Dataset5.copyData(this.Dataset4);\n    this.Grid5.createFormat();\n    this.Grid5.setRealRowSize(-1, 32);\n    this.Grid5.setRealRowSize(0, 32);\n};",
      "questionFormat": "codeBlankChoice"
    },
    {
      "id": "NX-F3-21",
      "type": "mc",
      "q": "(핵심) Q21. 복사 대상과 원본 객체 구분\nDataset4에서 Dataset5로 데이터를 복사하고 Grid5에서 포맷을 만든다. Grid5는 Dataset5에 바인딩되어 있다.\n빈칸 【1】 → 【2】 → 【3】에 들어갈 내용의 올바른 조합을 고르시오.",
      "code": "this.btn_5_1_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    this.【1】.copyData(this.【2】);\n    this.【3】.createFormat();\n    this.Grid5.setRealRowSize(-1, 32);\n    this.Grid5.setRealRowSize(0, 32);\n};",
      "a": 0,
      "ex": [
        "copyData()를 호출하는 객체는 복사 대상 Dataset5이고, 인수는 원본 Dataset4입니다. createFormat()을 호출하는 객체는 Grid5입니다. copyData()의 복사 행은 NORMAL이며 원본의 삭제 목록은 복사되지 않습니다.",
        "복사 방향이 반대입니다. 대상 Dataset5에서 copyData(this.Dataset4)를 호출해야 합니다.",
        "createFormat()의 호출 대상은 Dataset이 아니라 Grid5입니다.",
        "copyData()의 호출 대상은 Grid가 아닌 복사 대상 Dataset5입니다."
      ],
      "blankCount": 3,
      "columnIds": [],
      "title": "복사 대상과 원본 객체 구분",
      "sourceHandler": "btn_5_1_onclick",
      "source": "사용자 제공 이벤트 예제 코드. 요청에 따라 오타·정렬·반올림을 보완한 코드 기준.",
      "referenceUrls": [
        "https://docs.tobesoft.com/reference_guide_nexacro_n_v24_ko/Dataset",
        "https://docs.tobesoft.com/reference_guide_nexacro_n_v24_ko/Grid"
      ],
      "c": [
        "【1】 Dataset5\n【2】 Dataset4\n【3】 Grid5",
        "【1】 Dataset4\n【2】 Dataset5\n【3】 Grid5",
        "【1】 Dataset5\n【2】 Dataset4\n【3】 Dataset5",
        "【1】 Grid5\n【2】 Dataset4\n【3】 Grid5"
      ],
      "choiceParts": [
        [
          "Dataset5",
          "Dataset4",
          "Grid5"
        ],
        [
          "Dataset4",
          "Dataset5",
          "Grid5"
        ],
        [
          "Dataset5",
          "Dataset4",
          "Dataset5"
        ],
        [
          "Grid5",
          "Dataset4",
          "Grid5"
        ]
      ],
      "completedCode": "this.btn_5_1_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    this.Dataset5.copyData(this.Dataset4);\n    this.Grid5.createFormat();\n    this.Grid5.setRealRowSize(-1, 32);\n    this.Grid5.setRealRowSize(0, 32);\n};",
      "questionFormat": "codeBlankChoice"
    },
    {
      "id": "NX-F3-22",
      "type": "mc",
      "q": "(핵심) Q22. 사원 한 행만 찾아 새 행으로 복사\nDataset4에서 KR040 사원을 찾고, Dataset5에 새 행을 만든 뒤 해당 사원만 복사한다. 원본 사원은 존재하고 두 Dataset의 컬럼 구성은 같다.\n빈칸 【1】 → 【2】 → 【3】에 들어갈 내용의 올바른 조합을 고르시오.",
      "code": "this.btn_5_2_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    var nFromRow = this.Dataset4.【1】(\"EMPL_ID\", \"KR040\");\n    var nToRow = this.Dataset5.【2】();\n    this.Dataset5.【3】(nToRow, this.Dataset4, nFromRow);\n};",
      "a": 1,
      "ex": [
        "예제의 첫 호출은 컬럼 ID와 검색값을 받으므로 findRow()가 필요합니다. findRowExpr()의 조건식 인수와 구분하세요.",
        "findRow()로 원본 행 인덱스를 얻고, addRow()로 대상 Dataset의 새 행 인덱스를 얻은 뒤 copyRow()로 값을 복사합니다. copyRow() 자체는 새 행을 만들어 주지 않습니다. 실제 코드에서는 검색 실패 여부를 먼저 확인하는 것이 필요합니다.",
        "getRowCount()는 행 개수 조회일 뿐 새 행을 만들지 않습니다. 복사할 대상 행은 addRow()로 만듭니다.",
        "요구한 것은 지정한 한 행 복사입니다. 대상행·원본객체·원본행을 받는 copyRow()를 사용해야 합니다."
      ],
      "blankCount": 3,
      "columnIds": [
        "EMPL_ID"
      ],
      "title": "사원 한 행만 찾아 새 행으로 복사",
      "sourceHandler": "btn_5_2_onclick",
      "source": "사용자 제공 이벤트 예제 코드. 요청에 따라 오타·정렬·반올림을 보완한 코드 기준.",
      "referenceUrls": [
        "https://docs.tobesoft.com/reference_guide_nexacro_n_v24_ko/Dataset"
      ],
      "c": [
        "【1】 findRowExpr\n【2】 addRow\n【3】 copyRow",
        "【1】 findRow\n【2】 addRow\n【3】 copyRow",
        "【1】 findRow\n【2】 getRowCount\n【3】 copyRow",
        "【1】 findRow\n【2】 addRow\n【3】 copyData"
      ],
      "choiceParts": [
        [
          "findRowExpr",
          "addRow",
          "copyRow"
        ],
        [
          "findRow",
          "addRow",
          "copyRow"
        ],
        [
          "findRow",
          "getRowCount",
          "copyRow"
        ],
        [
          "findRow",
          "addRow",
          "copyData"
        ]
      ],
      "completedCode": "this.btn_5_2_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    var nFromRow = this.Dataset4.findRow(\"EMPL_ID\", \"KR040\");\n    var nToRow = this.Dataset5.addRow();\n    this.Dataset5.copyRow(nToRow, this.Dataset4, nFromRow);\n};",
      "questionFormat": "codeBlankChoice"
    },
    {
      "id": "NX-F3-23",
      "type": "mc",
      "q": "(핵심) Q23. copyRow의 세 인수 순서\n대상 Dataset5의 새 행 nToRow에 Dataset4의 nFromRow를 복사한다. copyRow()에 전달할 세 인수의 순서를 확인한다.\n빈칸 【1】 → 【2】 → 【3】에 들어갈 내용의 올바른 조합을 고르시오.",
      "code": "this.btn_5_2_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    var nFromRow = this.Dataset4.findRow(\"EMPL_ID\", \"KR040\");\n    var nToRow = this.Dataset5.addRow();\n    this.Dataset5.copyRow(【1】, 【2】, 【3】);\n};",
      "a": 2,
      "ex": [
        "첫 인수는 대상 행 nToRow, 세 번째는 원본 행 nFromRow입니다. 두 인덱스가 뒤바뀌었습니다.",
        "원본 Dataset 객체는 this.Dataset4입니다. Dataset5는 복사 대상입니다.",
        "형식은 대상Dataset.copyRow(대상행, 원본Dataset객체, 원본행)입니다. 원본 Dataset은 ID 문자열이 아니라 this.Dataset4 객체입니다. 컬럼 매핑을 생략하면 같은 컬럼 ID의 값을 복사합니다.",
        "두 번째 인수는 ID 문자열이 아니라 원본 Dataset 객체 this.Dataset4여야 합니다."
      ],
      "blankCount": 3,
      "columnIds": [
        "EMPL_ID"
      ],
      "title": "copyRow의 세 인수 순서",
      "sourceHandler": "btn_5_2_onclick",
      "source": "사용자 제공 이벤트 예제 코드. 요청에 따라 오타·정렬·반올림을 보완한 코드 기준.",
      "referenceUrls": [
        "https://docs.tobesoft.com/reference_guide_nexacro_n_v24_ko/Dataset"
      ],
      "c": [
        "【1】 nFromRow\n【2】 this.Dataset4\n【3】 nToRow",
        "【1】 nToRow\n【2】 this.Dataset5\n【3】 nFromRow",
        "【1】 nToRow\n【2】 this.Dataset4\n【3】 nFromRow",
        "【1】 nToRow\n【2】 \"Dataset4\"\n【3】 nFromRow"
      ],
      "choiceParts": [
        [
          "nFromRow",
          "this.Dataset4",
          "nToRow"
        ],
        [
          "nToRow",
          "this.Dataset5",
          "nFromRow"
        ],
        [
          "nToRow",
          "this.Dataset4",
          "nFromRow"
        ],
        [
          "nToRow",
          "\"Dataset4\"",
          "nFromRow"
        ]
      ],
      "completedCode": "this.btn_5_2_onclick = function(obj:nexacro.Button, e:nexacro.ClickEventInfo)\n{\n    var nFromRow = this.Dataset4.findRow(\"EMPL_ID\", \"KR040\");\n    var nToRow = this.Dataset5.addRow();\n    this.Dataset5.copyRow(nToRow, this.Dataset4, nFromRow);\n};",
      "questionFormat": "codeBlankChoice"
    },
    {
      "id": "NX-MC-24",
      "type": "mc",
      "q": "(보충) Q24. Grid 컬럼 너비 자동 맞춤\nGrid1 너비에 맞게 컬럼 영역을 자동 조절하는 코드로 올바른 것은?",
      "c": [
        "this.Grid1.set_autofittype(\"col\");",
        "this.Dataset1.set_autofittype(\"col\");",
        "this.Grid1.set_autofittype(\"row\");",
        "this.Grid1.getColCount();"
      ],
      "a": 0,
      "ex": [
        "Grid의 autofittype을 col로 설정합니다. 고정 컬럼 등은 자동 조절 대상에서 제외될 수 있습니다.",
        "화면의 컬럼 너비 조절은 Dataset이 아니라 Grid의 속성입니다.",
        "row는 컬럼 너비를 맞추는 설정값이 아닙니다.",
        "Dataset 컬럼 수 조회와 Grid 컬럼 자동 너비는 다른 기능입니다."
      ],
      "title": "Grid 컬럼 너비 자동 맞춤",
      "columnIds": [],
      "source": "이번 이벤트 예제에는 없는 이전 수업 메모 및 승인된 보완 내용. 객관식으로 출제.",
      "referenceUrls": [
        "https://docs.tobesoft.com/reference_guide_nexacro_n_v24_ko/Grid"
      ]
    },
    {
      "id": "NX-MC-25",
      "type": "mc",
      "q": "(보충) Q25. 조건 필터 적용\nDataset1에서 급여가 6000보다 큰 행만 표시하고, 나머지 행은 삭제하지 않는 코드는?",
      "c": [
        "this.Dataset1.findRowExpr(\"SALARY > 6000\");",
        "this.Dataset1.filter(\"SALARY > 6000\");",
        "this.Dataset1.extractRows(\"SALARY > 6000\");",
        "this.Dataset1.deleteMultiRows([0, 1]);"
      ],
      "a": 1,
      "ex": [
        "첫 일치 행의 인덱스 조회이며 표시 행을 제한하지 않습니다.",
        "filter()는 조건에 맞는 행만 표시하고 숨긴 행을 삭제하지 않습니다.",
        "인덱스 배열만 반환하며 필터를 적용하지 않습니다.",
        "행을 실제로 삭제하는 동작이므로 요구와 다릅니다."
      ],
      "title": "조건 필터 적용",
      "columnIds": [
        "SALARY"
      ],
      "source": "이번 이벤트 예제에는 없는 이전 수업 메모 및 승인된 보완 내용. 객관식으로 출제.",
      "referenceUrls": [
        "https://docs.tobesoft.com/reference_guide_nexacro_n_v24_ko/Dataset"
      ]
    },
    {
      "id": "NX-MC-26",
      "type": "mc",
      "q": "(보충) Q26. 필터 적용 행 수와 전체 행 수\n삭제되지 않은 행은 총 10개이고 필터 후 표시되는 행은 4개이다. getRowCount()와 getRowCountNF() 결과 순서로 맞는 것은?",
      "c": [
        "10, 4",
        "4, 4",
        "4, 10",
        "10, 10"
      ],
      "a": 2,
      "ex": [
        "순서가 반대입니다. getRowCount()는 표시 대상 4행입니다.",
        "NF는 필터로 숨긴 행을 포함합니다.",
        "현재 표시 행 수 4, 필터에 관계없는 현재 행 수 10입니다. 삭제 목록은 둘 다 포함하지 않습니다.",
        "getRowCount()에는 숨긴 행을 포함하지 않습니다."
      ],
      "title": "필터 적용 행 수와 전체 행 수",
      "columnIds": [],
      "source": "이번 이벤트 예제에는 없는 이전 수업 메모 및 승인된 보완 내용. 객관식으로 출제.",
      "referenceUrls": [
        "https://docs.tobesoft.com/reference_guide_nexacro_n_v24_ko/Dataset"
      ]
    },
    {
      "id": "NX-MC-27",
      "type": "mc",
      "q": "(보충) Q27. 필터 해제\n이미 적용한 Dataset1의 필터를 해제하여 삭제되지 않은 행을 다시 모두 표시하는 코드는?",
      "c": [
        "this.Dataset1.set_keystring(\"\");",
        "this.Dataset1.getRowCountNF();",
        "this.Dataset1.filter(\"false\");",
        "this.Dataset1.filter(\"\");"
      ],
      "a": 3,
      "ex": [
        "정렬·그룹 키 설정을 비우는 것이며 filterstr을 해제하는 호출이 아닙니다.",
        "필터에 관계없는 행 수를 조회할 뿐, 필터를 해제하지 않습니다.",
        "항상 거짓인 조건이므로 행이 표시되지 않습니다.",
        "빈 문자열 조건으로 필터를 해제합니다. 데이터 복원이나 삭제 취소가 아니라 숨김 조건 해제입니다."
      ],
      "title": "필터 해제",
      "columnIds": [],
      "source": "이번 이벤트 예제에는 없는 이전 수업 메모 및 승인된 보완 내용. 객관식으로 출제.",
      "referenceUrls": [
        "https://docs.tobesoft.com/reference_guide_nexacro_n_v24_ko/Dataset"
      ]
    },
    {
      "id": "NX-MC-28",
      "type": "mc",
      "q": "(보충) Q28. Grid와 Dataset 바인딩\nGrid5에 Dataset5를 ID 문자열로 연결하는 코드로 올바른 것은?",
      "c": [
        "this.Grid5.set_binddataset(\"Dataset5\");",
        "this.Dataset5.set_binddataset(\"Grid5\");",
        "this.Grid5.copyData(this.Dataset5);",
        "this.Dataset5.createFormat();"
      ],
      "a": 0,
      "ex": [
        "Grid의 binddataset 속성에 Dataset ID를 설정합니다. 이 작업은 예제 btn_5_1에서 이미 되어 있다고 가정했습니다.",
        "바인딩 속성의 설정 대상은 Grid입니다.",
        "copyData()는 Dataset 간 데이터 복사 메서드입니다.",
        "createFormat()은 Grid의 포맷 생성 메서드입니다."
      ],
      "title": "Grid와 Dataset 바인딩",
      "columnIds": [],
      "source": "이번 이벤트 예제에는 없는 이전 수업 메모 및 승인된 보완 내용. 객관식으로 출제.",
      "referenceUrls": [
        "https://docs.tobesoft.com/reference_guide_nexacro_n_v24_ko/Grid"
      ]
    },
    {
      "id": "NX-MC-29",
      "type": "mc",
      "q": "(보충) Q29. 정수 반올림과 백 단위 반올림\nMath.round(12.346)과 nexacro.round(1234.56, -2)의 결과를 순서대로 고르면?",
      "c": [
        "12.35, 1234.56",
        "12, 1200",
        "12, 1234.56",
        "13, 1200"
      ],
      "a": 1,
      "ex": [
        "표준 Math.round()는 지정 소수 자릿수 반올림이 아닌 정수 반올림입니다.",
        "각각 가장 가까운 정수 12와 백 단위 반올림 1200입니다.",
        "nexacro.round()의 자릿수 -2는 백 단위 반올림입니다.",
        "12.346을 가장 가까운 정수로 반올림하면 12입니다."
      ],
      "title": "정수 반올림과 백 단위 반올림",
      "columnIds": [],
      "source": "이번 이벤트 예제에는 없는 이전 수업 메모 및 승인된 보완 내용. 객관식으로 출제.",
      "referenceUrls": [
        "https://docs.tobesoft.com/reference_guide_nexacro_n_v24_ko/NexacroAPI"
      ]
    },
    {
      "id": "NX-MC-30",
      "type": "mc",
      "q": "(보충) Q30. Expr 이름과 조건식 지원\n문자열 조건식과 관련된 설명 중 올바른 것은?",
      "c": [
        "이름이 Expr로 끝나는 메서드만 조건식을 받을 수 있다.",
        "findRowExpr()와 extractRows()는 모두 인덱스 배열을 반환한다.",
        "filter(), extractRows(), getCaseAvg()도 문자열 조건식을 받을 수 있다.",
        "조건식 안에 쓰는 컬럼 ID는 작은따옴표로 감싸야만 값으로 해석된다."
      ],
      "a": 2,
      "ex": [
        "Expr라는 이름이 없어도 조건식을 지원하는 메서드가 있습니다.",
        "findRowExpr()는 첫 인덱스 하나, extractRows()는 인덱스 배열을 반환합니다.",
        "이 세 메서드도 조건식을 받으며 각각 표시 필터·인덱스 배열·조건부 평균 기능입니다.",
        "DEPT_CODE == 'K10'처럼 컬럼 ID는 표현식에서 직접 참조하고 비교할 문자열값에 따옴표를 씁니다."
      ],
      "title": "Expr 이름과 조건식 지원",
      "columnIds": [],
      "source": "이번 이벤트 예제에는 없는 이전 수업 메모 및 승인된 보완 내용. 객관식으로 출제.",
      "referenceUrls": [
        "https://docs.tobesoft.com/reference_guide_nexacro_n_v24_ko/Dataset"
      ]
    }
  ]
};
