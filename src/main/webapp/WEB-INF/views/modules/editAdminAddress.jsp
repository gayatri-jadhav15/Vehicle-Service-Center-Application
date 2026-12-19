
<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>

<%@ taglib prefix="c" uri="jakarta.tags.core" %>

<!DOCTYPE html>
<html>

<head>
    <meta charset="UTF-8">
    <title>Edit Admin Address</title>

    <link rel="stylesheet"
          href="${pageContext.request.contextPath}/css/style.css">
</head>

<body>

<div class="admin-address-edit-page">

    <div class="admin-address-edit-card">

        <div class="admin-address-edit-header">
            <h2>Edit Admin Address</h2>
            <p>Update administrator address information below.</p>
        </div>

        <form action="${pageContext.request.contextPath}/admin/address/updateAdmin"
              method="post">

            <input type="hidden"
                   name="addressId"
                   value="${address.addressId}">

            <div class="admin-address-edit-grid">

                <div class="form-group">
                    <label>Select Admin</label>

                    <select name="adminId" required>
                        <option value="">-- Select Admin --</option>

                        <c:forEach items="${adminList}" var="admin">
                            <option value="${admin.adminId}"
                                ${address.admin.adminId == admin.adminId ? 'selected' : ''}>
                                ${admin.firstName} ${admin.lastName}
                                (ID: ${admin.adminId})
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

            <div class="admin-address-edit-actions">

                <button type="submit">
                    Update Admin Address
                </button>

                <a href="${pageContext.request.contextPath}/adminDashboard?section=addresses&addressType=admin">
                    Cancel
                </a>

            </div>

        </form>

    </div>

</div>

</body>
</html>
