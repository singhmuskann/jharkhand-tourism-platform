const register = async (req, res) => {
  return res.json({
    success: true,
    message: "User registered successfully (mock)"
  });
};

const login = async (req, res) => {
  return res.json({
    success: true,
    message: "Login successful (mock)",
    token: "dummy-token"
  });
};

const getProfile = async (req, res) => {
  return res.json({
    success: true,
    data: {
      user: {
        name: "Demo User",
        email: "demo@example.com"
      }
    }
  });
};

const updateProfile = async (req, res) => {
  return res.json({
    success: true,
    message: "Profile updated successfully"
  });
};

const changePassword = async (req, res) => {
  return res.json({
    success: true,
    message: "Password changed successfully"
  });
};

const logout = async (req, res) => {
  return res.json({
    success: true,
    message: "Logged out successfully"
  });
};

module.exports = {
  register,
  login,
  getProfile,
  updateProfile,
  changePassword,
  logout
};