root {
  method: "post"
  path: "/payment-instructions"

  request {
    body {
      accounts[] {
        id string
        balance number<min:0>
        currency string<uppercase|length:3>
      }
      instruction string<trim>
    }
  }

  response {
    status number
    message? string
    data any
  }
}
