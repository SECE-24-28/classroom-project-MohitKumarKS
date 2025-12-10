import styled from "styled-components";
export const MyportfolioStyle = styled.div`
    .tit{
        text-align: center;
        font-size: 2.5rem;
        font-family: "Work Sans", sans-serif;
        margin-bottom: 2rem;
        color: #2c3e50;
    }
    .head{
        background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
        border-radius: 15px;
        padding: 3rem;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        max-width: 800px;
        margin: 0 auto;
    }
    .text{
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }
    .name{
        font-family: "Work Sans", sans-serif;
        font-size: 3rem;
        margin-bottom: 0.5rem;
        font-weight: 700;
    }
    .role{
        font-family: "Work Sans", sans-serif;
        font-size: 1.5rem;
        color: #6c757d;
        margin-bottom: 1rem;
        font-weight: 500;
    }
    .details{
        letter-spacing: 0.5px;
        font-family: "Work Sans", sans-serif;
        font-size: 1.1rem;
        line-height: 1.6;
        font-weight: 400;
        color: #495057;
        margin-bottom: 2rem;
    }
    .skills{
        background: white;
        padding: 1.5rem;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
    }
    .skills h3{
        font-family: "Work Sans", sans-serif;
        color: #2c3e50;
        margin-bottom: 1rem;
        font-size: 1.3rem;
    }
    .skills ul{
        list-style: none;
        padding: 0;
    }
    .skills li{
        font-family: "Work Sans", sans-serif;
        padding: 0.5rem 0;
        color: #495057;
        border-bottom: 1px solid #e9ecef;
    }
    .skills li:last-child{
        border-bottom: none;
    }
    .personaldetails{
        padding: 2rem;
    }
    .r{
        color: #3baaac;
        background: linear-gradient(45deg, #3baaac, #2c8a8c);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
    }
`;