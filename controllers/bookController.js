const books = require("../models/bookModel");
const Stripe = require("stripe");
const stripe = Stripe(
  "sk_test_51RuT9W2MMbUr2oAY9zKFHL61nl6CdUp1srw2nIT95Cy5WNXqJ6ayTlIw3783z5kWgP9vHs1cIyyvDJmiRBH8fh010071K3Bl5q"
);
exports.addBook = async (req, res) => {
  const { title, author, price } = req.body;
  const cover = req.file.filename;
  const seller = req.payload.email;
  try {
    const existingBook = await books.findOne({ title, seller });
    if (existingBook) {
      res.status(400).json("Book already added by user");
    } else {
      const newBook = new books({ title, author, cover, price, seller });
      await newBook.save();
      res.status(200).json(newBook);
    }
  } catch (err) {
    res.status(500).json(err);
  }
};

exports.getBooks = async (req, res) => {
  try {
    const allBooks = await books.find();
    res.status(200).json(allBooks);
  } catch (err) {
    res.status(500).json(err);
  }
};
exports.getABook = async (req, res) => {
  const { id } = req.params;
  try {
    const bookDetails = await books.findById(id);
    res.status(200).json(bookDetails);
  } catch (err) {
    res.status(500).json(err);
  }
};
exports.makepayment = async (req, res) => {
  const { bookDetails } = req.body;
  const { email } = req.payload;
  try {
    const result = await books.findByIdAndUpdate(
      bookDetails._id,
      { $set: { status: "sold", buyer: email } },
      { new: true }
    );
    console.log(result);
    //  Stripe line_items must be an array
    const line_items = [
      {
        price_data: {
          currency: "inr",
          product_data: {
            name: bookDetails.title,
          },
          unit_amount: bookDetails.price * 100, // amount in cents
        },
        quantity: 1,
      },
    ];
    //create stripe checkoutsession
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items,
      mode: "payment",
      success_url: "http://localhost:5173/paymentsuccess",
      cancel_url: "http://localhost:5173/paymenterror",
    });
    //  Send session URL to frontend
    res.status(200).json({ url: session.url, sessionId: session.id });
  } catch (err) {
    res.status(500).json(err);
  }
};
