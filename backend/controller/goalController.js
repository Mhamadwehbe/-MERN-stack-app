import Goal from "../models/goal";

export async function getGoal(req, res) {
  const goal = await Goal.find({ user: req.user.id });
  res.json(goal);
}

export async function setGoal(req,res) {
    const {name, amount } = req.body;

    let goal= await Goal.findOne({ user : req.user.id });

    if(goal) {
        goal.name = name;
        goal.amount= amount;
        await goal.save();
    } else {
        goal = await Goal.create({
            name,
            amount,
            user: req.user.id,
        });
    }

    res.json(goal);
    
}
