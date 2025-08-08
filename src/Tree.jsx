import { initialTravelPlan } from "./tree_data";
import { useState } from "react";
export default function Tree() {
  const [plan, setPlan] = useState(initialTravelPlan);

  const root = plan[0];
  const childIds = root.childIds;

  function handleCompletedItem(id, parentId) {
    const childIds = plan[parentId].childIds.filter(
      (childId) => childId !== id
    );
    const nextChild = {
      ...plan[parentId],
      childIds: childIds,
    };
    const newPlan = {
      ...plan,
      [parentId]: nextChild,
    };
    setPlan(newPlan);
  }

  return (
    <div>
      <h3>{root.title}</h3>
      {childIds.length > 0 && (
        <ol>
          {childIds.map((childId) => (
            <TreeLeave
              id={childId}
              parentId={0}
              plan={plan}
              onComplete={handleCompletedItem}
            />
          ))}
        </ol>
      )}
    </div>
  );
}

function TreeLeave({ id, parentId, plan, onComplete }) {
  const childIds = plan[id].childIds;
  return (
    <li>
      <h4>
        {plan[id].title}
        <button onClick={() => onComplete(id, parentId)}>Complete</button>
      </h4>
      {childIds.length > 0 && (
        <ol>
          {childIds.map((childId) => (
            <TreeLeave
              id={childId}
              parentId={id}
              plan={plan}
              onComplete={onComplete}
            />
          ))}
        </ol>
      )}
    </li>
  );
}
