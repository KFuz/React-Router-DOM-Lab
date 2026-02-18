import { useParams } from "react-router-dom"
import { useState } from "react"
import { useEffect } from "react"
import axios from "axios"

function MailboxDetails() {

  const urlParametersObject = useParams()

  const mailboxIdFromUrl = urlParametersObject.mailboxId

  const [mailboxObject, setMailboxObject] = useState(null)

  useEffect(function () {

    async function getSingleMailbox() {

      const req = await axios.get(
        "https://mailbox-lab.onrender.com/mailboxes/" + mailboxIdFromUrl
      )

      const mailboxDataFromServer = req.data

      setMailboxObject(mailboxDataFromServer)
    }

    getSingleMailbox()

  }, [mailboxIdFromUrl])

  if (mailboxObject === null) {
    return <h3>Loading...</h3>
  }

  return (
    <div>

      <h2>Mailbox Details</h2>

      <p>Owner: {mailboxObject.boxOwner}</p>

      <p>Size: {mailboxObject.size}</p>

      <p>ID: {mailboxObject._id}</p>

    </div>
  )
}

export default MailboxDetails
