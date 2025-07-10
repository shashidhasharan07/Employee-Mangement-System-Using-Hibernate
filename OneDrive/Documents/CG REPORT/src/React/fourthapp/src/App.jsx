import { useState, useEffect } from "react"
function App() {
  const [c1, setC1] = useState(0)
  const [c2, setC2] = useState(0)
  const [c3, setC3] = useState(0)

  const [leader, setLeader] = useState(' ')

  const handleC1 = () => {
    setC1(c1 + 1)
  }

   const handleC2 = () => {
    setC2(c2 + 1)
  }

  const handleC3 = () => {
    setC3(c3 + 1)
  }

  // Update leader when vote counts change
  useEffect(() => {
    if (c1 > c2 && c1 > c3)
      setLeader('Candidate 1 is leading');
    else if (c2 > c3 && c2 > c1)
      setLeader('Candidate 2 is leading');
    else if (c3 > c1 && c3 > c2)
      setLeader('Candidate 3 is leading');
    else
      setLeader('No candidate is leading');
  }, [c1, c2, c3]);


  return (
    <>
      <h3>Voting app!</h3>
      <button onClick={handleC1}>
        Vote for Candidate 1 
      </button>
      <br></br><br></br>

       <button onClick={handleC2} >
        Vote for Candidate 2 
      </button>
      <br></br><br></br>

       <button onClick={handleC3}>
        Vote for Candidate 3
      </button>
      
      <h5>candidate 1 votes: {c1} </h5>
      <h5>candidate 2 votes: {c2} </h5>
      <h5>candidate 3 votes: {c3} </h5>
      <h4>Current leader: {leader}</h4>
    </>
  );
}
export default App