import { useState, useEffect } from 'react';
import Api from '../Api';

const UserDashboard = ( {token} ) => {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [complaints, setComplaints] = useState([]);

    const fetchComplaints = async () => {

        // const res = await fetch("http://localhost:9876/complaints", {
        //     method: "GET",
        //     headers: {
        //         Authorization: "Bearer " + token,
        //     }, 
        // });

        // const data = await res.json(); 

        const {data} = await Api("/complaints", "GET", null, token);

        setComplaints(data);
    }

    const addComplaint = async () => {
        
        // await fetch("http://localhost:9876/complaints", {
        //     method: "POST",
        //     headers: {
        //         "Content-Type": "application/json",
        //         Authorization: "Bearer " + token,
        //     },
        //     body: JSON.stringify({ title, description })
        // });

        await Api("/complaints", "POST", { title, description }, token);


        setTitle("");
        setDescription("");

        fetchComplaints();
    }

    useEffect(() => {
        fetchComplaints();
    }, []);

return (
    <>

      <h2>Your Complaints</h2>
      
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br/>

      <input
        placeholder='Description'
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br/>

      <button onClick={addComplaint}> Add Complaint </button>

      <br/>

      <ul>
        {
            complaints.map((c) => (
                <li key={c._id}>
                    <strong> {c.title} </strong>
                    <br />
                    <>{c.description}</>
                    <br/>
                    Status: <em>{c.status}</em>
                    <br/>
                    {c.adminRemark ? (<> Admin Remark: { c.adminRemark }</>) : (<></>)}
                </li>
            ))
        }
      </ul>
    </>

  )
}

export default UserDashboard
