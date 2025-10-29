export const handler = async (event) => {
  let x, y;

  // API Gateway로부터의 POST 요청 본문(body) 파싱
  try {
      const params = event.queryStringParameters || {};
      x = params.x;
      y = params.y;

  } catch (e) {
      // JSON 파싱 실패 시
      return {
          statusCode: 400,
          body: JSON.stringify({
              type: "error",
              message: "Invalid JSON format in request body"
          })
      };
  }

  // 1. x 유효성 검사
  if (x === undefined || x === null || x === '' || isNaN(Number(x))) {
      return {
          statusCode: 400,
          body: JSON.stringify({
              type: "error",
              message: "x should be a number."
          })
      };
  }

  // 2. y 유효성 검사
  if (y === undefined || y === null || y === '' || isNaN(Number(y))) {
      return {
          statusCode: 400,
          body: JSON.stringify({
              type: "error",
              message: "y should be a number."
          })
      };
  }

  // 3. 계산 수행 (문자열을 숫자로 변환)
  const numX = Number(x);
  const numY = Number(y);

  const sumResult = numX + numY;
  const prodResult = numX * numY;

  // 4. 성공 응답 반환
  return {
      statusCode: 200,
      body: JSON.stringify({
          type: "success",
          sum: sumResult,
          prod: prodResult
      })
  };
};