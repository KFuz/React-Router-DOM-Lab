import { useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"

function MailboxForm() {

  const [mailboxOwnerName, setMailboxOwnerName] = useState("")
  const [mailboxSizeSelection, setMailboxSizeSelection] = useState("Small")

  const navigateFunction = useNavigate()

  async function handleFormSubmission(event) {

    event.preventDefault()

    const req = await axios.post(
      "https://mailbox-lab.onrender.com/mailboxes",
      {
        boxOwner: mailboxOwnerName,
        size: mailboxSizeSelection
      }
    )

    const createdMailbox = req.data

    navigateFunction("/mailboxes")
  }

  return (
    <div>

      <h2>Create New Mailbox</h2>

      <form onSubmit={handleFormSubmission}>

        <p>Owner Name:</p>

        <input
          type="text"
          value={mailboxOwnerName}
          onChange={function (event) {
            setMailboxOwnerName(event.target.value)
          }}
        />

        <p>Size:</p>

        <select
          value={mailboxSizeSelection}
          onChange={function (event) {
            setMailboxSizeSelection(event.target.value)
          }}
        >
          <option>Small</option>
          <option>Medium</option>
          <option>Large</option>
        </select>

        <br></br>
        <br></br>

        <button type="submit">Create Mailbox</button>

      </form>

    </div>
  )
}

export default MailboxForm
