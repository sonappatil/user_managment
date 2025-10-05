const Customer = require("../models/Customer");

exports.homepage = async (req, res) => {
    const messages = await req.flash('success_msg');
    const locals = {
        title: "NodeJs",
        description: "Free Nodejs User Management System"
    }

    let perPage = 10;
    let page = parseInt(req.query.page) || 1;

    try {
        const customers = await Customer.aggregate([
            { $sort: { createdAt: 1 } },
            { $skip: perPage * page - perPage },
            { $limit: perPage }
        ]);
        const count = await Customer.countDocuments();

        res.render("index", {
            locals,
            customers,
            current : page,
            currentPage: page,   // ✅ pass as currentPage
            pageSize: perPage,
            pages: Math.ceil(count / perPage),
            messages
        });

    } catch (error) {
        console.error("Error rendering homepage:", error);
        res.status(500).send("Internal Server Error");
    }
};

exports.addCustomer = async (req, res) => {
    try {
        const locals = {
            title: "Add New Customer",
            description: "Free Nodejs User Management System"
        }
        res.render("customer/add_customer", { locals });
    } catch (error) {
        console.error("Error rendering add customer page:", error);
        res.status(500).send("Internal Server Error");
    }
};

exports.postCustomer = async (req, res) => {
    console.log(req.body);

    const newCustomer = new Customer({
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        tel: req.body.tel,
        email: req.body.email,
        details: req.body.details
    });
    try {
        await Customer.create(newCustomer);
        await req.flash('success_msg', 'Customer added successfully');

        res.redirect("/");
    } catch (error) {
        console.error("Error rendering add customer page:", error);
        res.status(500).send("Internal Server Error");
    }
};

exports.viewCustomer = async (req, res) => {
    try {
        const customerId = req.params.id;
        const customer = await Customer.findOne({_id: customerId});

        if (!customer) {
            return res.status(404).send("Customer not found");
        }
        const locals = {    
            title: "View Customer",
            description: "Free Nodejs User Management System"
        };
        res.render("customer/view", { locals, customer });
    } catch (error) {
        console.error("Error rendering view customer page:", error);
        res.status(500).send("Internal Server Error");
    }       
};

exports.editCustomer = async (req, res) => {
    try {
        const customerId = req.params.id;
        const customer = await Customer.findOne({_id: customerId});

        if (!customer) {
            return res.status(404).send("Customer not found");
        }   
        const locals = {    
            title: "Edit Customer",
            description: "Free Nodejs User Management System"
        };
        res.render("customer/edit", { locals, customer });
    } catch (error) {
        console.error("Error rendering edit customer page:", error);
        res.status(500).send("Internal Server Error");
    }   
};

exports.updateCustomer = async (req, res) => {
    try {
        const customerId = req.params.id;
        const customer = await Customer.findOne({_id: customerId});

        if (!customer) {
            return res.status(404).send("Customer not found");
        }   
        customer.firstName = req.body.firstName;
        customer.lastName = req.body.lastName;
        customer.tel = req.body.tel;
        customer.email = req.body.email;
        customer.details = req.body.details;  
        customer.updatedAt = Date.now();

        await customer.save();
        await req.flash('success_msg', 'Customer updated successfully');

        res.redirect(`/edit/${customerId}`);
    } catch (error) {
        console.error("Error updating customer:", error);
        res.status(500).send("Internal Server Error");
    }   
};

exports.deleteCustomer = async (req, res) => {
    try {
        const customerId = req.params.id;
        const customer = await Customer.findOne({_id: customerId});

        if (!customer) {
            return res.status(404).send("Customer not found");
        }   
        await Customer.deleteOne({_id: customerId});
        await req.flash('success_msg', 'Customer deleted successfully');    
        res.redirect("/");
    } catch (error) {       
        console.error("Error deleting customer:", error);
        res.status(500).send("Internal Server Error");
    }
};

exports.searchCustomers = async (req, res) => {
  const locals = {
    title: "Search Customer Data",
    description: "Free NodeJs User Management System",
  };

  try {
    let searchTerm = req.body.searchTerm;
    const searchNoSpecialChar = searchTerm.replace(/[^a-zA-Z0-9 ]/g, "");

    const customers = await Customer.find({
      $or: [
        { firstName: { $regex: new RegExp(searchNoSpecialChar, "i") } },
        { lastName: { $regex: new RegExp(searchNoSpecialChar, "i") } },
      ],
    });

    res.render("search", {
      customers,
      locals,
    });
  } catch (error) {
    console.log(error);
  }
};