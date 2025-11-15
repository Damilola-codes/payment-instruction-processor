root {
  accounts[] {
	  id string
    balance number<min:0>
    currency string<uppercase|length:3>
  }

  instruction string<trim>
}
