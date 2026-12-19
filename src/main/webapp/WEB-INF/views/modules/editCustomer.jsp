
<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>

<!DOCTYPE html>
<html>
<head>

<meta charset="UTF-8">
<title>Edit Customer | AutoCare</title>

<link rel="stylesheet"
      href="${pageContext.request.contextPath}/css/style.css">

</head>

<body>

<div class="edit-page">

    <h2>Update Customer Details</h2>

    <p>Update the customer's personal and contact information.</p>

    <form class="edit-form"
          action="${pageContext.request.contextPath}/admin/customer/update"
          method="post">

        <input type="hidden" name="customerId"
               value="${customer.customerId}">

        <div class="form-group">
            <label>First Name</label>
            <input type="text" name="firstName"
                   value="${customer.firstName}" required>
        </div>

        <div class="form-group">
            <label>Middle Name</label>
            <input type="text" name="middleName"
                   value="${customer.middleName}">
        </div>

        <div class="form-group">
            <label>Last Name</label>
            <input type="text" name="lastName"
                   value="${customer.lastName}" required>
        </div>

        <div class="form-group">
            <label>Phone Number</label>
            <input type="text" name="phone1"
                   value="${customer.phone1}" required>
        </div>

        <div class="form-group">
            <label>Alternate Phone Number</label>
            <input type="text" name="phone2"
                   value="${customer.phone2}">
        </div>

        <div class="form-group">
            <label>Email</label>
            <input type="email" name="emailId"
                   value="${customer.emailId}" required>
        </div>

        <div class="form-group">
            <label>Date of Birth</label>
            <input type="date" name="dateOfBirth"
                   value="${customer.dateOfBirth}" required>
        </div>

        <div class="form-group">
            <label>Gender</label>

            <select name="gender" required>

                <option value="Male"
                    ${customer.gender == 'Male' ? 'selected' : ''}>
                    Male
                </option>

                <option value="Female"
                    ${customer.gender == 'Female' ? 'selected' : ''}>
                    Female
                </option>

                <option value="Other"
                    ${customer.gender == 'Other' ? 'selected' : ''}>
                    Other
                </option>

            </select>
        </div>

        <div class="form-group full-width">
            <button type="submit">Update Customer</button>
        </div>

    </form>

    <a class="back-link"
       href="${pageContext.request.contextPath}/adminDashboard?section=customers">
        &#8592; Back to Customers
    </a>

</div>

</body>
</html>
