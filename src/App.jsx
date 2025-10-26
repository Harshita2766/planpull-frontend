import { useState, useEffect } from "react";

function App() {
  const [message, setMessage] = useState("Loading...");
  const [groupName, setGroupName] = useState("");
  const [creatorId, setCreatorId] = useState("");
  const [pollData, setPollData] = useState({ group_id: "", question: "", options: ["", "", ""] });
  const [voteData, setVoteData] = useState({ poll_id: "", user_id: "", option_index: 0 });

  // Test backend connection
  useEffect(() => {
    fetch("http://localhost:5000/")   
      .then(res => res.json())
      .then(data => setMessage(data.message))
      .catch(() => setMessage("Error connecting to backend 😢"));
  }, []);

  // Create Group
  const handleCreateGroup = () => {
    fetch("http://localhost:5000/groups", {   // <- changed here
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: groupName, creator: Number(creatorId) }),
    })
      .then(res => res.json())
      .then(data => alert(data.message))
      .catch(err => alert("Error creating group 😢"));
  };

  // Create Poll
  const handleCreatePoll = () => {
    fetch("http://localhost:5000/polls", {   // <- changed here
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        group_id: Number(pollData.group_id),
        question: pollData.question,
        options: pollData.options,
      }),
    })
      .then(res => res.json())
      .then(data => alert(data.message))
      .catch(err => alert("Error creating poll 😢"));
  };

  // Vote Poll
  const handleVote = () => {
    fetch(`http://localhost:5000/polls/${voteData.poll_id}/vote`, {   // <- changed here
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        user_id: Number(voteData.user_id),
        option_index: Number(voteData.option_index),
      }),
    })
      .then(res => res.json())
      .then(data => alert(data.message))
      .catch(err => alert("Error voting 😢"));
  };

  return (
    <div style={{ textAlign: "center", fontFamily: "sans-serif" }}>
      <h1>PlanPull Frontend ✅</h1>
      <h2>Backend says:</h2>
      <p>{message}</p>

      <hr />

      <h3>Create Group</h3>
      <input placeholder="Group Name" value={groupName} onChange={e => setGroupName(e.target.value)} />
      <input placeholder="Creator ID" value={creatorId} onChange={e => setCreatorId(e.target.value)} />
      <button onClick={handleCreateGroup}>Create Group</button>

      <hr />

      <h3>Create Poll</h3>
      <input placeholder="Group ID" value={pollData.group_id} onChange={e => setPollData({ ...pollData, group_id: e.target.value })} />
      <input placeholder="Poll Question" value={pollData.question} onChange={e => setPollData({ ...pollData, question: e.target.value })} />
      <input placeholder="Option 1" value={pollData.options[0]} onChange={e => setPollData({ ...pollData, options: [e.target.value, pollData.options[1], pollData.options[2]] })} />
      <input placeholder="Option 2" value={pollData.options[1]} onChange={e => setPollData({ ...pollData, options: [pollData.options[0], e.target.value, pollData.options[2]] })} />
      <input placeholder="Option 3" value={pollData.options[2]} onChange={e => setPollData({ ...pollData, options: [pollData.options[0], pollData.options[1], e.target.value] })} />
      <button onClick={handleCreatePoll}>Create Poll</button>

      <hr />

      <h3>Vote Poll</h3>
      <input placeholder="Poll ID" value={voteData.poll_id} onChange={e => setVoteData({ ...voteData, poll_id: e.target.value })} />
      <input placeholder="User ID" value={voteData.user_id} onChange={e => setVoteData({ ...voteData, user_id: e.target.value })} />
      <input placeholder="Option Index (0/1/2)" value={voteData.option_index} onChange={e => setVoteData({ ...voteData, option_index: e.target.value })} />
      <button onClick={handleVote}>Vote</button>
    </div>
  );
}

export default App;
