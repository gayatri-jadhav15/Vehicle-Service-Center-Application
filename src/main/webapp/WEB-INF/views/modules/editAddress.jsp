
<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>

<%@ taglib prefix="c" uri="jakarta.tags.core" %>

<!DOCTYPE html>
<html>

<head>

    <meta charset="UTF-8">
    <title>Edit Employee Address</title>

    <link rel="stylesheet"
          href="${pageContext.request.contextPath}/css/style.css">

</head>

<body>

<div class="address-edit-container">

    <div class="address-card">

        <div class="address-card-header">

            <h2>Edit Employee Address</h2>

            <p>Update employee address information below.</p>

        </div>

        <form action="${pageContext.request.contextPath}/admin/address/update"
              method="post">

            <input type="hidden"
                   name="addressId"
                   value="${address.addressId}">

            <div class="address-form-grid">

                <div class="form-group">

                    <label>Select Employee</label>

                    <select name="employeeId" required>

                        <option value="">-- Select Employee --</option>

                        <c:forEach items="${employeeList}" var="emp">

                            <option value="${emp.employeeId}"
                                ${address.employee.employeeId == emp.employeeId ? 'selected' : ''}>

                                ${emp.firstName} ${emp.lastName}
                                (ID: ${emp.employeeId})

                            </option>

                        </c:forEach>

                    </select>

                </div>


                <div class="form-group">

                    <label>Address Details</label>

                    <input type="text"
                           name="addressDetails"
                           value="${address.addressDetails}"
                           placeholder="Enter complete address"
                           required>

                </div>


                <div class="form-group">

                    <label>City / Town</label>

                    <input type="text"
                           name="cityTown"
                           value="${address.cityTown}"
                           placeholder="Enter city or town"
                           required>

                </div>


                <div class="form-group">

                    <label>Taluka</label>

                    <input type="text"
                           name="taluka"
                           value="${address.taluka}"
                           placeholder="Enter taluka">

                </div>


                <div class="form-group">

                    <label>State</label>

                    <input type="text"
                           name="state"
                           value="${address.state}"
                           placeholder="Enter state"
                           required>

                </div>


                <div class="form-group">

                    <label>Country</label>

                    <input type="text"
                           name="country"
                           value="${address.country}"
                           placeholder="Enter country"
                           required>

                </div>


                <div class="form-group">

                    <label>Pincode</label>

                    <input type="text"
                           name="pincode"
                           value="${address.pincode}"
                           placeholder="Enter pincode"
                           required>

                </div>

            </div>


            <div class="address-edit-actions">

                <button type="submit" class="address-save-btn">
                    Update Employee Address
                </button>

                <a href="${pageContext.request.contextPath}/adminDashboard?section=addresses&addressType=employee"
                   class="address-cancel-btn">

                    Cancel

                </a>

            </div>

        </form>

    </div>

</div>

</body>

</html>
