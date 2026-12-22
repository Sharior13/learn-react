import ThoughtItem from './ThoughtItem.jsx';

const Thoughts = ({thoughts, setThoughts})=>{
    return (
        <div className="thoughts-list">
            {thoughts.map((thought)=>{
                return <ThoughtItem key={thought.id} thought={thought} setThoughts={setThoughts}></ThoughtItem>
            })}
        </div>
    );
};

export default Thoughts;