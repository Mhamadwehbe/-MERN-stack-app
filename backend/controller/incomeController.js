import Income from "../models/Income.js";

export async function getIncomes(req, res) {
  const incomes = await Income.find({ user: req.user.id });
  res.json(incomes);
}

export async function addIncome(req, res) {
  const { source, amount } = req.body;

  const income = await Income.create({
    source,
    amount,
    user: req.user.id,
  });
  res.status(201).json(income);

}

export async function updatedIncome(req,res) {
    const income = await Income.findByIdAndUpdate(req.params.id, req.body, {
        mew: true,
    }
        
    );
    res.json(income);
}


export async function deleteIncome(req,res) {
    await Income.findByIdAndDelete(req.params.id);
    res.json({message: " Income Deleted"});
    
}


