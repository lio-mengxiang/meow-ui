import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { Form } from '../index';

function FormWrapper({
  children,
  formRef,
  ...props
}: {
  children: React.ReactNode;
  formRef: React.MutableRefObject<any>;
  [key: string]: any;
}) {
  const [form] = Form.useForm();
  formRef.current = form;
  return (
    <Form form={form} {...props}>
      {children}
    </Form>
  );
}

describe('FormProps', () => {
  describe('style', () => {
    it('should apply style to form element', () => {
      render(
        <Form style={{ width: 600, backgroundColor: 'red' }}>
          <Form.Item field="name">
            <input />
          </Form.Item>
        </Form>,
      );
      const formEl = document.querySelector('form');
      expect(formEl).not.toBeNull();
      expect(formEl!.style.width).toBe('600px');
      expect(formEl!.style.backgroundColor).toBe('red');
    });
  });

  describe('className', () => {
    it('should apply className to form element', () => {
      render(
        <Form className="custom-form my-form">
          <Form.Item field="name">
            <input />
          </Form.Item>
        </Form>,
      );
      const formEl = document.querySelector('form');
      expect(formEl).toHaveClass('custom-form');
      expect(formEl).toHaveClass('my-form');
    });
  });

  describe('disabled', () => {
    it('should disable all form items when form is disabled', () => {
      render(
        <Form disabled>
          <Form.Item field="name">
            <input data-testid="name-input" />
          </Form.Item>
          <Form.Item field="age">
            <input data-testid="age-input" />
          </Form.Item>
        </Form>,
      );
      expect(screen.getByTestId('name-input')).toBeDisabled();
      expect(screen.getByTestId('age-input')).toBeDisabled();
    });

    it('should not disable items when form is not disabled', () => {
      render(
        <Form>
          <Form.Item field="name">
            <input data-testid="name-input" />
          </Form.Item>
        </Form>,
      );
      expect(screen.getByTestId('name-input')).not.toBeDisabled();
    });
  });

  describe('form', () => {
    it('should use external form instance', () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item field="name">
            <input />
          </Form.Item>
        </FormWrapper>,
      );
      formRef.current.setFieldsValue({ name: 'test' });
      expect(formRef.current.getFieldValue('name')).toBe('test');
    });
  });

  describe('id', () => {
    it('should set id on form element', () => {
      render(
        <Form id="my-form">
          <Form.Item field="name">
            <input />
          </Form.Item>
        </Form>,
      );
      const formEl = document.querySelector('form');
      expect(formEl).toHaveAttribute('id', 'my-form');
    });
  });

  describe('initialValues', () => {
    it('should set initial values on form fields', () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper
          formRef={formRef}
          initialValues={{ name: 'initial', age: 25 }}
        >
          <Form.Item field="name">
            <input data-testid="name-input" />
          </Form.Item>
          <Form.Item field="age">
            <input data-testid="age-input" />
          </Form.Item>
        </FormWrapper>,
      );
      expect(screen.getByTestId('name-input')).toHaveValue('initial');
      expect(screen.getByTestId('age-input')).toHaveValue('25');
    });
  });

  describe('validateTrigger', () => {
    it('should accept string validateTrigger', () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef} validateTrigger="onBlur">
          <Form.Item
            field="name"
            rules={[{ required: true, message: 'required' }]}
          >
            <input data-testid="name-input" />
          </Form.Item>
        </FormWrapper>,
      );
      expect(screen.getByTestId('name-input')).toBeInTheDocument();
    });

    it('should accept array validateTrigger', () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef} validateTrigger={['onBlur', 'onChange']}>
          <Form.Item
            field="name"
            rules={[{ required: true, message: 'required' }]}
          >
            <input data-testid="name-input" />
          </Form.Item>
        </FormWrapper>,
      );
      expect(screen.getByTestId('name-input')).toBeInTheDocument();
    });
  });

  describe('onValuesChange', () => {
    it('should call onValuesChange when field value changes', async () => {
      const onValuesChange = vi.fn();
      render(
        <Form onValuesChange={onValuesChange}>
          <Form.Item
            field="name"
            getValueFromEvent={(e: any) => e.target.value}
          >
            <input data-testid="name-input" />
          </Form.Item>
        </Form>,
      );
      const input = screen.getByTestId('name-input');
      await userEvent.type(input, 'hello');
      await waitFor(() => {
        expect(onValuesChange).toHaveBeenCalled();
      });
    });
  });

  describe('onChange', () => {
    it('should call onChange when user manipulates form item', async () => {
      const onChange = vi.fn();
      render(
        <Form onChange={onChange}>
          <Form.Item
            field="name"
            getValueFromEvent={(e: any) => e.target.value}
          >
            <input data-testid="name-input" />
          </Form.Item>
        </Form>,
      );
      const input = screen.getByTestId('name-input');
      await userEvent.type(input, 'hello');
      await waitFor(() => {
        expect(onChange).toHaveBeenCalled();
      });
    });
  });

  describe('scrollToFirstError', () => {
    it('should accept boolean scrollToFirstError', () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef} scrollToFirstError>
          <Form.Item
            field="name"
            rules={[{ required: true, message: 'required' }]}
          >
            <input data-testid="name-input" />
          </Form.Item>
        </FormWrapper>,
      );
      expect(screen.getByTestId('name-input')).toBeInTheDocument();
    });

    it('should accept object scrollToFirstError', () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper
          formRef={formRef}
          scrollToFirstError={{ behavior: 'smooth', block: 'center' }}
        >
          <Form.Item
            field="name"
            rules={[{ required: true, message: 'required' }]}
          >
            <input data-testid="name-input" />
          </Form.Item>
        </FormWrapper>,
      );
      expect(screen.getByTestId('name-input')).toBeInTheDocument();
    });
  });

  describe('validateMessages', () => {
    it('should use custom validateMessages', async () => {
      const validateMessages = {
        required: (_, { label }) => `必须填写 ${label}`,
      };
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef} validateMessages={validateMessages}>
          <Form.Item label="用户名" field="name" rules={[{ required: true }]}>
            <input data-testid="name-input" />
          </Form.Item>
        </FormWrapper>,
      );
      expect(screen.getByTestId('name-input')).toBeInTheDocument();
    });

    it('should use nested validateMessages', () => {
      const validateMessages = {
        string: {
          length: '字符数必须是 #{length}',
          match: '不匹配正则 #{pattern}',
        },
        number: {
          min: '最小值为 #{min}',
          max: '最大值为 #{max}',
        },
      };
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef} validateMessages={validateMessages}>
          <Form.Item field="name" rules={[{ type: 'string', length: 3 }]}>
            <input data-testid="name-input" />
          </Form.Item>
        </FormWrapper>,
      );
      expect(screen.getByTestId('name-input')).toBeInTheDocument();
    });
  });

  describe('onSubmit', () => {
    it('should call onSubmit when form is submitted', async () => {
      const onSubmit = vi.fn();
      render(
        <Form onSubmit={onSubmit}>
          <Form.Item field="name" initialValue="john">
            <input data-testid="name-input" />
          </Form.Item>
          <button type="submit" data-testid="submit-btn">
            Submit
          </button>
        </Form>,
      );
      await userEvent.click(screen.getByTestId('submit-btn'));
      await waitFor(() => {
        expect(onSubmit).toHaveBeenCalledWith(
          expect.objectContaining({ name: 'john' }),
        );
      });
    });
  });

  describe('onSubmitFailed', () => {
    it('should call onSubmitFailed when validation fails on submit', async () => {
      const onSubmitFailed = vi.fn();
      render(
        <Form onSubmitFailed={onSubmitFailed}>
          <Form.Item
            field="name"
            rules={[{ required: true, message: 'Name is required' }]}
          >
            <input data-testid="name-input" />
          </Form.Item>
          <button type="submit" data-testid="submit-btn">
            Submit
          </button>
        </Form>,
      );
      await userEvent.click(screen.getByTestId('submit-btn'));
      await waitFor(() => {
        expect(onSubmitFailed).toHaveBeenCalled();
      });
    });
  });
});
