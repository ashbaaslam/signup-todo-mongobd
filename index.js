app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/mydb', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

const UserSchema = new mongoose.Schema({
  username: String,
  email: String,
});
const User = mongoose.model("User", UserSchema);

app.post('/api/signup', async (req, res) => {
  const { username, email } = req.body;
  const user = new User({ username, email });
  await user.save();
  res.send({ message: 'User saved' });
});

app.listen(5000, () => console.log("Server running on port 5000"));