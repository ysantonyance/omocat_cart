import { useActionState, useEffect } from 'react';
import '/src/components/styles/Form.css'

function Form() {

    const [state, formAction, isPending] = useActionState( // ініціалізація стану, обробника форми та індикатора завантаження через хук useActionState
        async (_prevState, formData) => { // асинхронна функція, що отримує попередній стан та дані форми
            try {
                const email = formData.get('email');
                const country = formData.get('Country');
                const firstName = formData.get('First Name');
                const lastName = formData.get('Last Name');
                const companyName = formData.get('Company');
                const address = formData.get('Address');
                const apartment = formData.get('Apartment');
                const city = formData.get('City');
                const postcode = formData.get('Postcode');
                const phone = formData.get('Phone');
                const response = await fetch('https://jsonplaceholder.typicode.com/users', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        email,
                        country,
                        firstName,
                        lastName,
                        companyName,
                        address,
                        apartment,
                        city,
                        postcode,
                        phone
                    }),
                });
                const data = await response.json();
                console.log('Answer from API:', data);
                return {success: true, data};
            } catch (error) {
                console.error('Error API:', error);
                return {success: false, error: error.message};
            }
        },
        null
    );

    useEffect(() => {
        if (state) {
            console.log('State condition:', state);
        }
    }, [state]);

  return (
    <>
      <div className="form-container">
        <div>
            <form className='async-form' action={formAction}>
                <div className="info-section">
                    <img src="https://cdn.shopify.com/s/files/1/0330/1705/files/omocat_logo.png?v=1642200198&crop=center&width=32&height=32" alt="omocat-logo"/>
                    <p>
                        Cart   <span> <b> ᐳ </b> </span>
                        <b>Information</b>   <span> <b> ᐳ </b> </span>
                        Shipping   <span> <b> ᐳ </b> </span>
                        Payment
                    </p>
                </div>

                <div className="buttons-section">
                    <p>Express checkout</p>
                    <div className="buttons">
                        <button className='shop'>Shop</button>
                        <button className='paypal'>Paypal</button>
                        <button className='gpay'>Gpay</button>
                    </div>
                </div>

                    <div className="separation-section">
                        <hr className="separator" />
                        <p>OR</p>
                        <hr className="separator" />
                    </div>

                    <div className="contact-section">
                        <div className="contact">
                            <h2>Contact</h2>
                            <a href="">Sign in</a>
                        </div>

                        <div>
                            <div className='form-group'>
                                <input type="email" placeholder='Email' name='Email' disabled={isPending} required/>
                            </div>
                            <div className='checkbox'>
                                <input type="checkbox" id='checkbox' name='Checkbox'/>
                                <label htmlFor="checkbox">Email me with news</label>
                            </div>
                        </div>

                    </div>

                    <div className="shipping-section">

                        <h2>Shipping address</h2>
                        <select className='form-group' name="country" disabled={isPending} required>
                            <option value="UA">Ukraine</option>
                            <option value="US">United States</option>
                            <option value="UK">United Kingdom</option>
                        </select>
                        <div className="duo-input">
                            <input type="text" placeholder='First name' name='First Name' disabled={isPending} required/>
                            <input type="text" placeholder="Last name" name='Last name' disabled={isPending} required/>
                        </div>
                        <div className="form-group">
                            <input type="text" placeholder='Company (optional)' name='Company' disabled={isPending}/>
                        </div>
                        <div className="form-group">
                            <input type="text" placeholder='Address' name='Address' disabled={isPending} required/>
                        </div>
                        <div className="form-group">
                            <input type="text" placeholder='Apartment, suite, etc. (optional)' name='Apartment' disabled={isPending}/>
                        </div>

                        <div className="duo-input">
                            <input type="text" placeholder='City' name='City' disabled={isPending} required/>
                            <input type="text" placeholder='Postcode' name='Postcode' disabled={isPending} required/>
                        </div>
                        <div className="form-group">
                            <input type="phone" placeholder='Phone' name='Phone' disabled={isPending} required/>
                        </div>


                    </div>

                    <div className="returnOrContinue-section">
                        <a href="" className='return'><span>ᐸ </span> Return to cart</a>
                        <button className='continue' type='submit' disabled={isPending}>
                            {isPending? 'Sending...' : 'Continue to shipping'}
                        </button>
                    </div>

                    <div className="refund-section">
                        <hr className="separator" />
                        <a href="">Refund policy</a>
                    </div>
            </form>

        </div>
      </div>
    </>
  )
}

export default Form;
