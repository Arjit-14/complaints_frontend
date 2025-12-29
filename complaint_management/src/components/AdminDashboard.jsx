import { useState, useEffect } from 'react'
import Api from '../Api';

const AdminDashboard = ( {token} ) => {

    const [complaints, setComplaints] = useState([]);

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const fetchAllComplaints = async () => {

        // const res = await fetch("http://localhost:9876/admin/complaints", {
        //     method: "GET",
        //     headers: {
        //         Authorization: "Bearer " + token,
        //     },
        // });

        // const data = await res.json();

        const {data} = await Api(`/admin/complaints?page=${page}&limit=5`, "GET", null, token);

        setComplaints(data.complaints);
        setTotalPages(data.totalPages);
    };

    useEffect(() => {
        fetchAllComplaints();
    }, [page]);

    const [editStatus, setEditStatus] = useState("");
    const [editAdminRemark, setEditAdminRemark] = useState("");
    const [editComplaintId, setEditComplaintId] = useState(null);

    const editComplaint = async (editComplaintId) => {

        // await fetch(`http://localhost:9876/admin/complaints/${editComplaintId}`, {
        //     method: "PUT",
        //     headers: {
        //         "Content-Type": "application/json",
        //         Authorization: "Bearer " + token,
        //     },
        //     body: JSON.stringify({ status: editStatus, adminRemark: editAdminRemark }),
        // });

        await Api(`/admin/complaints/${editComplaintId}`, "PUT", { status: editStatus, adminRemark: editAdminRemark }, token);

        setEditComplaintId(null);
        setEditAdminRemark("");
        setEditStatus("");

        fetchAllComplaints();
    }


  return (
    <>
      <h2>Admin Panel</h2>

      <ul>
        { complaints.map((c) => (
            <li key = {c._id}>
                <strong> {c.title} </strong> 

                <button onClick={ () => {
                    setEditComplaintId(c._id);
                    setEditStatus(c.status);
                    setEditAdminRemark(c.adminRemark);
                } }>
                    ✏️
                </button>

                <br/>
                <> {c.description} </>
                <br/>
            
                {editComplaintId === c._id? (
                    <>
                        <b>Staus: </b>
                        {/* <input
                            // placeholder='Status'
                            value={editStatus}
                            onChange={(e) => setEditStatus(e.target.value)}
                        /> */}

                        <select
                            value={editStatus}
                            onChange={(e) => setEditStatus(e.target.value)}
                        >
                            <option value="open">open</option>
                            <option value="in_progress">in_Progress</option>
                            <option value="resolved">resolved</option>
                        </select>

                        <br/>

                        <b>Admin Remark: </b>
                        <input
                            // placeholder='Admin Remark'
                            value={editAdminRemark}
                            onChange={(e) => setEditAdminRemark(e.target.value)}
                        />

                        <br/>

                        <button onClick={() => editComplaint(editComplaintId) }>Update</button>
                    </>
                    ) : (
                    <>
                        <b>Staus: {c.status} </b>
                        <br/>
                        <strong>Admin Remark: {c.adminRemark? (<>{c.adminRemark}</>) : (<>None</>)}</strong>
                    </>
                )}
                <br/>
                <em> User : {c.userId.userName} </em>
            </li>
        ))

        }
      </ul>

      <button
        disabled = {page === 1}
        onClick={ () => setPage(page - 1)}
      >
        Prev
      </button>

      <span> Page {page} of {totalPages} </span>

      <button
        disabled={page === totalPages}
        onClick={() => setPage(page+1)}
      >
        Next
      </button>

      <br/>

      <button
        disable={page === totalPages}
        onClick={() => setPage(totalPages)}
      >
        Go to last page
      </button>

      <button
        disable={page === 1}
        onClick={() => setPage(1)}
      >
        Go to first page
      </button>

      <br/>
    </>
  )
}

export default AdminDashboard
