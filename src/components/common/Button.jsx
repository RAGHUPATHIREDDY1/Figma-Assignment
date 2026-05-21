function Button({ text, bg }) {
  return (
    <button
      className={`${bg} text-white px-5 py-2 rounded-md text-sm font-medium`}
    >
      {text}
    </button>
  )
}

export default Button