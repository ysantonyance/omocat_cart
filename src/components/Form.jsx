import { useActionState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import '/src/components/styles/Form.css'

const initialFormState = {
    email: '',
    country: '',
    firstName: '',
    lastName: '',
    company: '',
    address: '',
    apartment: '',
    city: '',
    postcode: '',
    phone: '',
    response: ''
}

const Form = () => {
  const {
      register,
      handleSubmit,
      watch,
      formState: {errors, isSubmitting},
      reset
  } = useForm({
      initialValues: initialFormState,
      mode: 'onChange',
  });

  const onSubmit = async (data) => {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({username: data.login})
        });

        if (response.ok) {
            console.log(`Answer status: ${response.status}`);
            console.log(`Data sent: ${data}`);
            alert('Data was successfully sent!');
            reset(initialFormState);
        } else {
            throw new Error(`Server's error: ${response.status}`);
        }
    } catch (error) {
        alert(error.message)
    }
  }

  const handleReset = () => {
      reset(initialFormState);
  }

  const password = watch('password');

  return (
    <>
      <div className="form-container">
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <fieldset className='async-form'>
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
                                <input
                                    type="email"
                                    placeholder='Email'
                                    name='Email'
                                    className={errors.email ? 'input-error' : ''}
                                    {...register('email', {
                                        required: 'Email is required',
                                        pattern: {
                                            value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                            message: 'Invalid email address'
                                        }
                                    })}
                                />
                                {
                                    errors.email && <span className='form-error'>{errors.email.message}</span>
                                }
                            </div>
                            <div className='checkbox'>
                                <input type="checkbox" id='checkbox' name='Checkbox'/>
                                <label htmlFor="checkbox">Email me with news</label>
                            </div>
                        </div>

                    </div>

                    <div className="shipping-section">

                        <h2>Shipping address</h2>
                        <select
                            className='form-group'
                            name="country"
                            {...register('country', {required: 'Country is required'})}
                        >

                            <option value="UA">Ukraine</option>
                            <option value="US">United States</option>
                            <option value="UK">United Kingdom</option>
                        </select>
                        {errors.country && <span className='form-error'>{errors.country.message}</span>}
                        <div className="duo-input">
                            <div style={{flex: 1, display: 'flex', flexDirection: 'column'}}>
                                <input
                                    type="text"
                                    placeholder='First name'
                                    name='First Name'
                                    className={errors.firstName ? 'input-error' : ''}
                                    {...register('firstName', {
                                        required: 'First name required',
                                        minLength: {value: 2, message: 'First name must be at least 2 characters'},
                                        maxLength: {value: 30, message: 'First name must be 30 characters at most'},
                                    })}
                                />
                                {
                                    errors.firstName && <span className='form-error'>{errors.firstName.message}</span>
                                }
                            </div>

                            <div style={{flex: 1, display: 'flex', flexDirection: 'column'}}>
                                <input
                                    type="text"
                                    placeholder="Last name"
                                    name='Last name'
                                    className={errors.lastName ? 'input-error' : ''}
                                    {...register('lastName', {
                                        required: 'Last name is required',
                                        minLength: {value: 3, message: 'Last name must be at least 3 characters'},
                                        maxLength: {value: 30, message: 'Last name must be 30 characters at most'},
                                    })}
                                />
                                {errors.lastName && <span className='form-error'>{errors.lastName.message}</span>}

                            </div>
                        </div>
                        <div className="form-group">
                            <input type="text" placeholder='Company (optional)' name='Company'/>
                        </div>
                        <div className="form-group">
                            <input
                                type="text"
                                placeholder='Address'
                                name='Address'
                                className={errors.address ? 'input-error' : ''}
                                {...register('address', {
                                    required: 'Address is required',
                                    maxLength: {value: 50, message: 'Address must be 50 characters at most'},
                                })}
                            />
                            {errors.address && <span className='form-error'>{errors.address.message}</span>}
                        </div>
                        <div className="form-group">
                            <input type="text" placeholder='Apartment, suite, etc. (optional)' name='Apartment'/>
                        </div>

                        <div className="duo-input">
                            <div style={{flex: 1, display: 'flex', flexDirection: 'column'}}>
                                <input
                                    type="text"
                                    placeholder='City'
                                    name='City'
                                    className={errors.city ? 'input-error' : ''}
                                    {...register('city', {
                                        required: 'City is required',
                                        minLength: {value: 3, message: 'City must be at least 3 characters'},
                                        maxLength: {value: 30, message: 'City must be 30 characters at most'},
                                    })}
                                />
                                {errors.city && <span className='form-error'>{errors.city.message}</span>}
                            </div>

                            <div style={{flex: 1, display: 'flex', flexDirection: 'column'}}>
                                <input
                                    type="text"
                                    placeholder='Postcode'
                                    name='Postcode'
                                    className={errors.postcode ? 'input-error' : ''}
                                    {...register('postcode', {
                                        required: 'Postcode is required',
                                    })}
                                />
                                {errors.postcode && <span className='form-error'>{errors.postcode.message}</span>}

                            </div>
                        </div>
                        <div className="form-group">
                            <input
                                type="phone"
                                placeholder='Phone'
                                name='Phone'
                                className={errors.phone ? 'input-error' : ''}
                                {...register('phone', {
                                    required: 'Phone is required',
                                    pattern: {
                                        value: /^\+?[\d\s-]{10,}$/,
                                        message: 'Invalid phone number'
                                    }
                                })}
                            />
                            {errors.phone && <span className='form-error'>{errors.phone.message}</span>}
                        </div>


                    </div>

                    <div className="returnOrContinue-section">
                        <a href="" className='return'><span>ᐸ </span> Return to cart</a>
                        <input
                            type="submit"
                            value='Continue to shipping'
                            disabled={isSubmitting}
                            className='continue'
                        />
                    </div>

                    <div className="refund-section">
                        <hr className="separator" />
                        <a href="">Refund policy</a>
                    </div>
                </fieldset>
            </form>

        </div>
      </div>
    </>
  )
}

export default Form;
