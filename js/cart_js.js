const act_btn = document.querySelectorAll('.shop_btn')


// Define the callback function
function handleClick(event) {
  const get_id=act_btn.id
  console.log(get_id)
}

act_btn.addEventListener('click', handleClick);