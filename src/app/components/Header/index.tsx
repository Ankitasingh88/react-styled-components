'use client'
import styled from 'styled-components'

const StyledHeader = styled.header`
  padding: 24px;
  background-color: #144552;
`

const StyledPageTitle = styled.h1`
  font-size: 4rem;
  color: blue;
  text-align: center;
  margin: 24px;

 @media (max-width: 600px) {
    font-size: 1.5rem;
  }

  @media (max-width: 400px) {
    font-size: 2rem;
  } 
`

const Header = () => {
    return (
        <>
        <StyledHeader>
          <StyledPageTitle>TO-DO-LIST</StyledPageTitle>  
        </StyledHeader>   
        </>      
    )
}

export default Header

