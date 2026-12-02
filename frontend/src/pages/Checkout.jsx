import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { ArrowLeft, ArrowRight, Check, LockKeyhole, MapPin, PackageCheck, ShoppingBag, Truck, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Page = styled.main`
  max-width: 1280px;
  margin: 0 auto;
  padding: 136px 32px 88px;

  @media (max-width: 640px) {
    padding: 112px 18px 56px;
  }
`;

const Intro = styled.div`
  margin-bottom: 36px;
`;

const Eyebrow = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  color: #987638;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
`;

const Title = styled.h1`
  color: #211e1a;
  font-size: clamp(36px, 5vw, 52px);
  font-weight: 500;
  letter-spacing: -0.5px;
`;

const Subtitle = styled.p`
  margin-top: 10px;
  color: #77736d;
  font-size: 15px;
`;

const Progress = styled.ol`
  display: flex;
  align-items: center;
  max-width: 680px;
  margin: 0 0 36px;
  padding: 0;
  list-style: none;
`;

const ProgressStep = styled.li`
  display: flex;
  align-items: center;
  gap: 10px;
  color: ${(p) => (p.$active || p.$complete ? '#28241f' : '#aaa59d')};
  font-size: 12px;
  font-weight: ${(p) => (p.$active ? 600 : 500)};
  white-space: nowrap;
`;

const StepDot = styled.span`
  width: 30px;
  height: 30px;
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  border: 1px solid ${(p) => (p.$active || p.$complete ? '#b79447' : '#d8d3ca')};
  border-radius: 50%;
  background: ${(p) => (p.$complete ? '#b79447' : p.$active ? '#fbf7ee' : 'transparent')};
  color: ${(p) => (p.$complete ? '#fff' : p.$active ? '#87662d' : '#aaa59d')};
  font-size: 11px;
`;

const StepConnector = styled.span`
  height: 1px;
  flex: 1;
  min-width: 24px;
  margin: 0 14px;
  background: #e4dfd6;
`;

const Layout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.45fr) minmax(310px, 0.85fr);
  align-items: start;
  gap: clamp(24px, 4vw, 52px);

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const FormCard = styled.div`
  overflow: hidden;
  border: 1px solid #eae6de;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 14px 42px rgba(48, 39, 24, 0.045);
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
`;

const FormSection = styled.section`
  padding: 30px 34px 34px;

  & + & {
    border-top: 1px solid #efede8;
  }

  @media (max-width: 640px) {
    padding: 24px 20px;
  }
`;

const SectionHeading = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;

  > span {
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: #f7f2e8;
    color: #987638;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.5px;
  }

  h2 {
    color: #28241f;
    font-family: 'Inter', sans-serif;
    font-size: 17px;
    font-weight: 600;
    letter-spacing: 0;
  }

  p {
    margin-left: auto;
    color: #99948b;
    font-size: 12px;
  }

  @media (max-width: 480px) {
    align-items: flex-start;

    p {
      display: none;
    }
  }
`;

const FieldGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px 16px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;

const FormGroup = styled.div`
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 8px;
  grid-column: ${(p) => (p.$full ? '1 / -1' : 'auto')};
`;

const Label = styled.label`
  color: #514d46;
  font-size: 12px;
  font-weight: 600;
`;

const Input = styled.input`
  width: 100%;
  height: 50px;
  padding: 0 14px;
  border: 1px solid #e2ded6;
  border-radius: 8px;
  outline: none;
  background: #fdfcf9;
  color: #28241f;
  font: inherit;
  font-size: 14px;
  transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;

  &::placeholder {
    color: #aaa59d;
  }

  &:hover {
    border-color: #c9c1b4;
  }

  &:focus {
    border-color: #b79447;
    background: #fff;
    box-shadow: 0 0 0 3px rgba(183, 148, 71, 0.12);
  }
`;

const FormActions = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding: 24px 34px;
  border-top: 1px solid #efede8;
  background: #fdfcf9;

  @media (max-width: 560px) {
    align-items: stretch;
    flex-direction: column-reverse;
    padding: 20px;
  }
`;

const AddressSection = styled.section`
  padding: 26px 34px 30px;
  border-top: 1px solid #efede8;

  @media (max-width: 640px) {
    padding: 24px 20px;
  }
`;

const SavedAddress = styled.div`
  margin-bottom: 20px;
  padding: 16px;
  border: 1px solid #eae6de;
  border-radius: 10px;
  background: #fdfcf9;
  color: #777168;
  font-size: 13px;
  line-height: 1.7;

  strong {
    color: #302c26;
  }
`;

const AddressActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;

  @media (max-width: 560px) {
    flex-direction: column;

    button {
      width: 100%;
    }
  }
`;

const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1100;
  display: grid;
  place-items: center;
  padding: 20px;
  background: rgba(26, 24, 21, 0.62);
  backdrop-filter: blur(4px);
`;

const AddressDialog = styled.div`
  width: min(660px, 100%);
  max-height: min(90vh, 820px);
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
  border: 1px solid #eae6de;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.24);
`;

const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px 30px;
  border-bottom: 1px solid #efede8;

  h2 {
    color: #28241f;
    font-family: 'Inter', sans-serif;
    font-size: 18px;
    font-weight: 600;
    letter-spacing: 0;
  }

  @media (max-width: 640px) {
    padding: 20px;
  }
`;

const CloseButton = styled.button`
  display: grid;
  width: 36px;
  height: 36px;
  place-items: center;
  border: 1px solid #eae6de;
  border-radius: 50%;
  background: #fff;
  color: #706b62;
  cursor: pointer;

  &:hover {
    color: #211e1a;
    border-color: #b79447;
  }
`;

const CancelButton = styled.button`
  min-height: 52px;
  padding: 0 18px;
  border: 1px solid #e2ded6;
  border-radius: 8px;
  background: #fff;
  color: #706b62;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    border-color: #b79447;
    color: #28241f;
  }
`;

const ContinueLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #706b62;
  font-size: 13px;
  font-weight: 500;
  transition: color 0.2s;

  &:hover {
    color: #1a1a1a;
  }
`;

const Button = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 52px;
  padding: 0 22px;
  border: 0;
  border-radius: 8px;
  background: #211e1a;
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  cursor: pointer;
  transition: background 0.2s, transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-1px);
    background: #3a332a;
    box-shadow: 0 8px 18px rgba(33, 30, 26, 0.15);
  }

  &:focus-visible {
    outline: 3px solid rgba(183, 148, 71, 0.42);
    outline-offset: 3px;
  }

  @media (max-width: 560px) {
    width: 100%;
  }
`;

const Summary = styled.aside`
  position: sticky;
  top: 112px;
  padding: 28px;
  border: 1px solid #e7e1d7;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 14px 42px rgba(48, 39, 24, 0.055);

  @media (max-width: 900px) {
    position: static;
  }

  @media (max-width: 520px) {
    padding: 22px 18px;
  }
`;

const SummaryHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 20px;
  border-bottom: 1px solid #efede8;

  h2 {
    color: #28241f;
    font-family: 'Inter', sans-serif;
    font-size: 17px;
    font-weight: 650;
    letter-spacing: 0;
  }

  p {
    margin-top: 4px;
    color: #8d887f;
    font-size: 12px;
  }
`;

const BagIcon = styled.span`
  display: grid;
  width: 40px;
  height: 40px;
  place-items: center;
  border-radius: 50%;
  background: #f7f2e8;
  color: #987638;
`;

const Items = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 22px 0;
  border-bottom: 1px solid #efede8;
`;

const Item = styled.div`
  display: flex;
  align-items: center;
  gap: 13px;
  min-width: 0;

  img {
    width: 62px;
    height: 74px;
    flex: 0 0 auto;
    border: 1px solid #eee9e0;
    border-radius: 8px;
    background: #f7f4ee;
    object-fit: cover;
  }
`;

const ItemInfo = styled.div`
  flex: 1;
  min-width: 0;

  h3 {
    overflow: hidden;
    color: #302c26;
    font-family: 'Inter', sans-serif;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  p {
    margin-top: 5px;
    color: #8d887f;
    font-size: 11px;
  }
`;

const ItemPrice = styled.span`
  align-self: flex-start;
  color: #302c26;
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
`;

const ShippingNote = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin: 18px 0 4px;
  padding: 13px;
  border-radius: 9px;
  background: #f8f5ee;
  color: #716b60;

  svg {
    flex: 0 0 auto;
    margin-top: 1px;
    color: #987638;
  }

  p {
    font-size: 11px;
    line-height: 1.5;
  }

  strong {
    color: #4a443a;
  }
`;

const FreeShipping = styled.div`
  height: 4px;
  overflow: hidden;
  margin-top: 9px;
  border-radius: 4px;
  background: #e9e3d8;

  span {
    display: block;
    width: ${(p) => p.$progress}%;
    height: 100%;
    border-radius: inherit;
    background: #b79447;
    transition: width 0.3s;
  }
`;

const Totals = styled.div`
  display: flex;
  flex-direction: column;
  gap: 13px;
  padding-top: 20px;
`;

const TotalRow = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 16px;
  color: #777168;
  font-size: 13px;

  span:last-child {
    color: #39352f;
    font-weight: 500;
    white-space: nowrap;
  }
`;

const GrandTotal = styled(TotalRow)`
  align-items: center;
  margin-top: 4px;
  padding-top: 17px;
  border-top: 1px solid #e9e5dd;
  color: #29251f;
  font-size: 15px;
  font-weight: 700;

  span:last-child {
    color: #29251f;
    font-size: 21px;
    font-weight: 700;
  }
`;

const SecureNote = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  margin-top: 20px;
  color: #8d887f;
  font-size: 11px;

  svg {
    color: #987638;
  }
`;

export default function Checkout() {
  const { state: { cartItems, shippingAddress }, saveShippingAddress } = useCart();
  const navigate = useNavigate();
  const [addressModalOpen, setAddressModalOpen] = useState(false);

  const [address, setAddress] = useState(shippingAddress.address || '');
  const [city, setCity] = useState(shippingAddress.city || '');
  const [postalCode, setPostalCode] = useState(shippingAddress.postalCode || '');
  const [country, setCountry] = useState(shippingAddress.country || '');
  const [name, setName] = useState(shippingAddress.name || '');
  const [email, setEmail] = useState(shippingAddress.email || '');
  const [phone, setPhone] = useState(shippingAddress.phone || '');

  const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const shippingPrice = itemsPrice > 10000 ? 0 : 500;
  const taxPrice = Math.round(itemsPrice * 0.18);
  const totalPrice = itemsPrice + shippingPrice + taxPrice;
  const totalItems = cartItems.reduce((count, item) => count + item.qty, 0);
  const freeShippingThreshold = 10001;
  const remainingForFreeShipping = Math.max(freeShippingThreshold - itemsPrice, 0);
  const shippingProgress = Math.min((itemsPrice / freeShippingThreshold) * 100, 100);
  const hasSavedAddress = [
    'name',
    'email',
    'phone',
    'address',
    'city',
    'postalCode',
    'country',
  ].every((field) => Boolean(shippingAddress[field]));

  const submitHandler = (e) => {
    e.preventDefault();
    const deliveryAddress = { name, email, phone, address, city, postalCode, country };
    saveShippingAddress(deliveryAddress);

    navigate('/placeorder', {
      state: {
        ...deliveryAddress,
        itemsPrice,
        shippingPrice,
        taxPrice,
        totalPrice,
      },
    });
  };

  const continueToReview = () => {
    navigate('/placeorder', {
      state: {
        ...shippingAddress,
        itemsPrice,
        shippingPrice,
        taxPrice,
        totalPrice,
      },
    });
  };

  useEffect(() => {
    if (!addressModalOpen) return undefined;

    const previousBodyOverflow = document.body.style.overflow;
    const previousDocumentOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setAddressModalOpen(false);
    };

    window.addEventListener('keydown', closeOnEscape);
    return () => {
      window.removeEventListener('keydown', closeOnEscape);
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousDocumentOverflow;
    };
  }, [addressModalOpen]);

  return (
    <Page>
      <Intro>
        <Eyebrow><LockKeyhole size={14} /> Secure checkout</Eyebrow>
        <Title>Checkout</Title>
        <Subtitle>Review your items and add a delivery address to continue.</Subtitle>
      </Intro>

      <Progress aria-label="Checkout progress">
        <ProgressStep $complete>
          <StepDot $complete><Check size={14} /></StepDot>
          <span>Bag</span>
        </ProgressStep>
        <StepConnector />
        <ProgressStep $active aria-current="step">
          <StepDot $active>02</StepDot>
          <span>Delivery</span>
        </ProgressStep>
        <StepConnector />
        <ProgressStep>
          <StepDot>03</StepDot>
          <span>Review</span>
        </ProgressStep>
      </Progress>

      <Layout>
        <FormCard>
          <FormSection>
            <SectionHeading>
              <span>01</span>
              <h2>Your items</h2>
              <p>{totalItems} in your bag</p>
            </SectionHeading>
            <Items>
              {cartItems.map((item) => {
                const details = [item.size, item.color]
                  .filter((value) => value && value !== 'One Size' && value !== 'Default')
                  .join(' · ');

                return (
                  <Item key={item.cartKey || item.product}>
                    <img src={item.image} alt={item.name} />
                    <ItemInfo>
                      <h3>{item.name}</h3>
                      <p>{item.qty} × ₹{item.price.toLocaleString('en-IN')}{details ? ` · ${details}` : ''}</p>
                    </ItemInfo>
                    <ItemPrice>₹{(item.price * item.qty).toLocaleString('en-IN')}</ItemPrice>
                  </Item>
                );
              })}
            </Items>
          </FormSection>

          <AddressSection>
            <SectionHeading>
              <span>02</span>
              <h2>Delivery address</h2>
            </SectionHeading>
            {hasSavedAddress ? (
              <SavedAddress>
                <strong>{shippingAddress.name}</strong><br />
                {shippingAddress.address}<br />
                {shippingAddress.city}, {shippingAddress.postalCode}<br />
                {shippingAddress.country}<br />
                {shippingAddress.phone} · {shippingAddress.email}
              </SavedAddress>
            ) : (
              <p style={{ marginBottom: 20, color: '#8d887f', fontSize: 13 }}>
                Add a delivery address to continue to payment.
              </p>
            )}
            <AddressActions>
              <Button type="button" onClick={() => setAddressModalOpen(true)}>
                <MapPin size={16} />
                {hasSavedAddress ? 'Change delivery address' : 'Add delivery address'}
              </Button>
              {hasSavedAddress && (
                <Button type="button" onClick={continueToReview}>
                  Continue to payment <ArrowRight size={16} />
                </Button>
              )}
            </AddressActions>
          </AddressSection>

          <FormActions>
            <ContinueLink to="/shop"><ArrowLeft size={15} /> Continue shopping</ContinueLink>
          </FormActions>
        </FormCard>

        <Summary>
          <SummaryHeader>
            <div>
              <h2>Order summary</h2>
              <p>{totalItems} {totalItems === 1 ? 'item' : 'items'} in your bag</p>
            </div>
            <BagIcon><ShoppingBag size={18} /></BagIcon>
          </SummaryHeader>

          <ShippingNote>
            {shippingPrice === 0 ? <PackageCheck size={17} /> : <Truck size={17} />}
            <div>
              <p>
                {shippingPrice === 0
                  ? <><strong>Free shipping unlocked.</strong> Your order ships on us.</>
                  : <>Add <strong>₹{remainingForFreeShipping.toLocaleString('en-IN')}</strong> more for free shipping.</>}
              </p>
              <FreeShipping $progress={shippingProgress}><span /></FreeShipping>
            </div>
          </ShippingNote>

          <Totals>
            <TotalRow>
              <span>Subtotal</span>
              <span>₹{itemsPrice.toLocaleString('en-IN')}</span>
            </TotalRow>
            <TotalRow>
              <span>Shipping</span>
              <span>{shippingPrice === 0 ? 'Free' : `₹${shippingPrice.toLocaleString('en-IN')}`}</span>
            </TotalRow>
            <TotalRow>
              <span>GST (18%)</span>
              <span>₹{taxPrice.toLocaleString('en-IN')}</span>
            </TotalRow>
            <GrandTotal>
              <span>Total</span>
              <span>₹{totalPrice.toLocaleString('en-IN')}</span>
            </GrandTotal>
          </Totals>

          <SecureNote><LockKeyhole size={13} /> Your details are protected and secure</SecureNote>
        </Summary>
      </Layout>

      {addressModalOpen && (
        <ModalOverlay onMouseDown={(event) => {
          if (event.target === event.currentTarget) setAddressModalOpen(false);
        }}>
          <AddressDialog
            role="dialog"
            aria-modal="true"
            aria-labelledby="delivery-address-title"
            data-lenis-prevent
          >
            <ModalHeader>
              <h2 id="delivery-address-title">
                {hasSavedAddress ? 'Update delivery address' : 'Add delivery address'}
              </h2>
              <CloseButton
                type="button"
                onClick={() => setAddressModalOpen(false)}
                aria-label="Close address form"
              >
                <X size={18} />
              </CloseButton>
            </ModalHeader>

            <Form onSubmit={submitHandler}>
              <FormSection>
                <SectionHeading>
                  <span>01</span>
                  <h2>Contact information</h2>
                  <p>For order updates</p>
                </SectionHeading>
                <FieldGrid>
                  <FormGroup $full>
                    <Label htmlFor="checkout-name">Full name</Label>
                    <Input
                      id="checkout-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="e.g. Aanya Sharma"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </FormGroup>
                  <FormGroup>
                    <Label htmlFor="checkout-email">Email address</Label>
                    <Input
                      id="checkout-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </FormGroup>
                  <FormGroup>
                    <Label htmlFor="checkout-phone">Phone number</Label>
                    <Input
                      id="checkout-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                  </FormGroup>
                </FieldGrid>
              </FormSection>

              <FormSection>
                <SectionHeading>
                  <span>02</span>
                  <h2>Shipping address</h2>
                  <p>Where should we deliver?</p>
                </SectionHeading>
                <FieldGrid>
                  <FormGroup $full>
                    <Label htmlFor="checkout-address">Street address</Label>
                    <Input
                      id="checkout-address"
                      name="address"
                      type="text"
                      autoComplete="street-address"
                      placeholder="House number and street"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      required
                    />
                  </FormGroup>
                  <FormGroup>
                    <Label htmlFor="checkout-city">City</Label>
                    <Input
                      id="checkout-city"
                      name="city"
                      type="text"
                      autoComplete="address-level2"
                      placeholder="Your city"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      required
                    />
                  </FormGroup>
                  <FormGroup>
                    <Label htmlFor="checkout-postal">Postal code</Label>
                    <Input
                      id="checkout-postal"
                      name="postalCode"
                      type="text"
                      autoComplete="postal-code"
                      placeholder="6-digit PIN code"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      required
                    />
                  </FormGroup>
                  <FormGroup $full>
                    <Label htmlFor="checkout-country">Country</Label>
                    <Input
                      id="checkout-country"
                      name="country"
                      type="text"
                      autoComplete="country-name"
                      placeholder="India"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      required
                    />
                  </FormGroup>
                </FieldGrid>
              </FormSection>

              <FormActions>
                <CancelButton type="button" onClick={() => setAddressModalOpen(false)}>
                  Cancel
                </CancelButton>
                <Button type="submit">Save address & continue <ArrowRight size={16} /></Button>
              </FormActions>
            </Form>
          </AddressDialog>
        </ModalOverlay>
      )}
    </Page>
  );
}
