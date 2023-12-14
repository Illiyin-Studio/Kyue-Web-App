console.log("myScript.js is loaded and executed successfully.");
/**
 * Initialize Mollie Components instance
 */
function initMollie() {
    console.log("success init")
  var mollie = Mollie(
    "pfl_ZUVXa4NG92", // You can find your Profile ID in the Dashboard (https://www.mollie.com/dashboard/developers/api-keys)
    {
      locale: "en_US", // Optional. If not provided, we will determine the users' language by looking at the document and/or userAgent.
      testmode: true, // Set to true to enable test mode.
    }
  );

  /**
   * Get elements
   */
  var form = document.getElementById("creditCardForm");
  var formError = document.getElementById("form-error");
  var submitButton = document.getElementById("creditCardFormSubmit");

  /**
   * Create card holder input
   */
  var cardHolder = mollie.createComponent("cardHolder");
  console.log(cardHolder);
  cardHolder.mount("#CreditCardHolder");
  var cardHolderError = document.getElementById("CreditCardHolderError");

  cardHolder.addEventListener("change", function (event) {
    if (event.error && event.touched) {
      cardHolderError.textContent = event.error;
    } else {
      cardHolderError.textContent = "";
    }
  });

  /**
   * Create card number input
   */
  var cardNumber = mollie.createComponent("cardNumber");
  cardNumber.mount("#CreditCardNumber");
  var cardNumberError = document.getElementById("CreditCardNumberError");

  cardNumber.addEventListener("change", function (event) {
    if (event.error && event.touched) {
      cardNumberError.textContent = event.error;
    } else {
      cardNumberError.textContent = "";
    }
  });

  /**
   * Create expiry date input
   */
  var expiryDate = mollie.createComponent("expiryDate");
  expiryDate.mount("#CreditCardExpiry");
  var expiryDateError = document.getElementById("CreditCardExpiryError");

  expiryDate.addEventListener("change", function (event) {
    if (event.error && event.touched) {
      expiryDateError.textContent = event.error;
    } else {
      expiryDateError.textContent = "";
    }
  });

  /**
   * Create verification code input
   */
  var verificationCode = mollie.createComponent("verificationCode");
  verificationCode.mount("#CreditCardVerification");
  var verificationCodeError = document.getElementById(
    "CreditCardVerificationError"
  );

  verificationCode.addEventListener("change", function (event) {
    if (event.error && event.touched) {
      verificationCodeError.textContent = event.error;
    } else {
      verificationCodeError.textContent = "";
    }
  });

  /**
   * Disables the form inputs and submit button
   */
  function disableForm() {
    submitButton.disabled = true;
  }

  /**
   * Enables the form inputs and submit button
   */
  function enableForm() {
    submitButton.disabled = false;
  }

  /**
   * Submit handler
   */
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    disableForm();

    // Reset possible form error
    formError.textContent = "";

    // Get a payment token

    mollie.createToken().then(function (result) {
      var token = result.token;
      var error = result.error;

      if (error) {
        enableForm();
        formError.textContent = error.message;
        return;
      }

      // Add token to the form
      var tokenInput = document.createElement("input");
      tokenInput.setAttribute("name", "token");
      tokenInput.setAttribute("type", "hidden");
      tokenInput.setAttribute("value", token);

      form.appendChild(tokenInput);

      // Re-submit form to the server
      form.submit();
    });
  });
}

function paymentMollie() {
  /**
   * Get elements
   */
  var form = document.getElementById("paymentMethodForm");
  var formError = document.getElementById("form-error");
  var submitButton = document.getElementById("paymenMethodFormSubmit");

  /*Disables the form inputs and submit button*/
  function disableForm() {
    submitButton.disabled = true;
  }

  /**
   * Enables the form inputs and submit button
   */
  function enableForm() {
    submitButton.disabled = false;
  }

  /**
   * Submit handler
   */
  form.addEventListener("submit", function (event) {
    console.log("form submited")
    event.preventDefault();
    disableForm();

    var methodSelected = $("input[name='selectPayment']:checked").val();

    // Get a payment token
    if (methodSelected === "ApplePay") {
      const paymentData = {
        amount: {
          currency: "GBP",
          value: "60.00", // Use the selected service price
        },
        description: `Payment for Nihana`,
        redirectUrl: "http://api.kyue.app/api/mollie/success",
      };
    }

    var mollie = Mollie(
      "pfl_ZUVXa4NG92", // You can find your Profile ID in the Dashboard (https://www.mollie.com/dashboard/developers/api-keys)
      {
        locale: "en_US", // Optional. If not provided, we will determine the users' language by looking at the document and/or userAgent.
        testmode: true, // Set to true to enable test mode.
      }
    );
    // Create a Mollie Payment
    console.log(mollie);
    // mollie.payments.create(paymentData).then((payment) => {
    //   if (payment && payment.links && payment.links.checkout) {
    //     window.location.href = payment.links.checkout;
    //   }
    // });

    // mollie.createToken().then(function (result) {
    //   var token = result.token;
    //   var error = result.error;

    //   if (error) {
    //     enableForm();
    //     formError.textContent = error.message;
    //     return;
    //   }

    //   // Add token to the form
    //   var tokenInput = document.createElement("input");
    //   tokenInput.setAttribute("name", "token");
    //   tokenInput.setAttribute("type", "hidden");
    //   tokenInput.setAttribute("value", token);

    //   form.appendChild(tokenInput);

    //   // Re-submit form to the server
    //   form.submit();
    // });
  });
}
