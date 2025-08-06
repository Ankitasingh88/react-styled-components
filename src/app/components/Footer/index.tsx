'use client'
import styled from 'styled-components'

const StyledFooter = styled.footer`
  padding: 24px;
  background-color: #144552;
`

const StyledPageTitle = styled.h2`
  font-size: 4rem;
  color: #eef1ef;
  text-align: center;
  margin: 24px;

  @media (max-width: 600px) {
    font-size: 1.5rem;
  }

  @media (max-width: 400px) {
    font-size: 2rem;
  }
`

const Footer = () => {
    return (
        <>
        <StyledFooter>
          <StyledPageTitle>Made with 💖 by Ankita</StyledPageTitle>  
        </StyledFooter>
        </>      
    )
}

export default Footer