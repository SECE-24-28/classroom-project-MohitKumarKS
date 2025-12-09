import styled from "styled-components";

export const HelloWorldStyle = styled.div`
  .container {
    display: flex;
    background-color: lavender;
    gap: 20px;
    height:50vh; 
    align-items: center;
    justify-content: center;
  }

  .parent {
    display: flex;
    flex-direction: row;
    background-color: black;
    justify-content: space-evenly;
    align-items: center;
    gap: 20px;
    height: 150px;
    width: 250px;
    border-radius: 10px;
    margin-top:10px;
  }

  .parent1 {
    display: flex;
    flex-direction: row;
    background-color: blue;
    justify-content: space-evenly;
    align-items: center;
    gap: 20px;
    height: 150px;
    width: 250px;
    border-radius: 10px;
    margin-top:10px;
  }

  .square__child {
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background-color: red;
  }

  .square__child1 {
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background-color: yellow;
  }

  .square__child2 {
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background-color: green;
  }
`;
