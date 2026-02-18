import { useState } from "react"
import { useEffect } from "react"
import { Link } from "react-router-dom"
import axios from "axios"

function MailboxList() {

  const [mailboxArray, setMailboxArray] = useState([])

  useEffect(function () {

    async function getAllMailboxes() {

      const req = await axios.get(
        "https://mailbox-lab.onrender.com/mailboxes"
      )

      const mailboxData = req.data

      setMailboxArray(mailboxData)
    }

    getAllMailboxes()

  }, [])

  return (
    <div>

      <h2>Mailbox List</h2>

      {mailboxArray.map(function (singleMailbox) {

        return (
          <div key={singleMailbox._id}>

            <Link to={"/mailboxes/" + singleMailbox._id}>
              Mailbox {singleMailbox._id}
            </Link>

          </div>
        )

      })}

    </div>
  )
}

export default MailboxList
