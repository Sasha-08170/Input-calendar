// components/DatePickerField.styled.js
import styled from "styled-components";

export const DatePickerWrapper = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  margin: 40px auto;

  &.date-picker {
    width: 400px;
  }

  .date-picker__input {
    width: 100%;
    padding-right: 40px;
    text-align: center;
  }

  .date-picker__icon {
    position: absolute;
    right: 15px;
    top: 50%;
    transform: translateY(-50%);
    cursor: pointer;
    color: #6c757d;
  }

  .date-picker__popup {
    position: absolute;
    top: 110%;
    left: 0;
    width: 100%;
    background: #fff;
    border: 1px solid #dee2e6;
    border-radius: 0.375rem;
    padding: 10px;
    box-shadow: 0 5px 15px rgba(0,0,0,0.15);
    z-index: 1000;
  }

  .date-picker__button {
    margin-top: 10px;
  }
`;
