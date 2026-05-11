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

describe('FormInstance', () => {
  describe('getFieldsValue', () => {
    it('should get all fields values', () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper
          formRef={formRef}
          initialValues={{ name: 'john', age: 25 }}
        >
          <Form.Item field="name">
            <input />
          </Form.Item>
          <Form.Item field="age">
            <input />
          </Form.Item>
        </FormWrapper>,
      );
      const values = formRef.current.getFieldsValue();
      expect(values.name).toBe('john');
      expect(values.age).toBe(25);
    });

    it('should get specific fields values', () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper
          formRef={formRef}
          initialValues={{ name: 'john', age: 25 }}
        >
          <Form.Item field="name">
            <input />
          </Form.Item>
          <Form.Item field="age">
            <input />
          </Form.Item>
        </FormWrapper>,
      );
      const values = formRef.current.getFieldsValue(['name']);
      expect(values.name).toBe('john');
      expect(values.age).toBeUndefined();
    });
  });

  describe('getFieldValue', () => {
    it('should get single field value', () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef} initialValues={{ name: 'john' }}>
          <Form.Item field="name">
            <input />
          </Form.Item>
        </FormWrapper>,
      );
      expect(formRef.current.getFieldValue('name')).toBe('john');
    });
  });

  describe('getFieldError', () => {
    it('should get field error', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item
            field="name"
            rules={[{ required: true, message: 'required' }]}
          >
            <input data-testid="name-input" />
          </Form.Item>
        </FormWrapper>,
      );
      try {
        await formRef.current.validate();
      } catch (e) {
        const error = formRef.current.getFieldError('name');
        expect(error.message).toBe('required');
      }
    });

    it('should return null for valid field', () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef} initialValues={{ name: 'john' }}>
          <Form.Item field="name">
            <input />
          </Form.Item>
        </FormWrapper>,
      );
      expect(formRef.current.getFieldError('name')).toBeNull();
    });
  });

  describe('getFieldsError', () => {
    it('should get all fields errors', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item
            field="name"
            rules={[{ required: true, message: 'name required' }]}
          >
            <input data-testid="name-input" />
          </Form.Item>
          <Form.Item
            field="age"
            rules={[{ required: true, message: 'age required' }]}
          >
            <input data-testid="age-input" />
          </Form.Item>
        </FormWrapper>,
      );
      try {
        await formRef.current.validate();
      } catch (e) {
        const errors = formRef.current.getFieldsError();
        expect(errors.name).toBeDefined();
        expect(errors.age).toBeDefined();
      }
    });

    it('should get specific fields errors', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item
            field="name"
            rules={[{ required: true, message: 'name required' }]}
          >
            <input data-testid="name-input" />
          </Form.Item>
          <Form.Item
            field="age"
            rules={[{ required: true, message: 'age required' }]}
          >
            <input data-testid="age-input" />
          </Form.Item>
        </FormWrapper>,
      );
      try {
        await formRef.current.validate();
      } catch (e) {
        const errors = formRef.current.getFieldsError(['name']);
        expect(errors.name).toBeDefined();
        expect(errors.age).toBeUndefined();
      }
    });
  });

  describe('getTouchedFields', () => {
    it('should return touched fields', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item field="name" getValueFromEvent={(e) => e.target.value}>
            <input data-testid="name-input" />
          </Form.Item>
          <Form.Item field="age">
            <input data-testid="age-input" />
          </Form.Item>
        </FormWrapper>,
      );
      await userEvent.type(screen.getByTestId('name-input'), 'hello');
      await waitFor(() => {
        const touched = formRef.current.getTouchedFields();
        expect(touched).toContain('name');
      });
      const touched = formRef.current.getTouchedFields();
      expect(touched).not.toContain('age');
    });
  });

  describe('getFields', () => {
    it('should get all fields store', () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper
          formRef={formRef}
          initialValues={{ name: 'john', age: 25 }}
        >
          <Form.Item field="name">
            <input />
          </Form.Item>
          <Form.Item field="age">
            <input />
          </Form.Item>
        </FormWrapper>,
      );
      const fields = formRef.current.getFields();
      expect(fields.name).toBe('john');
      expect(fields.age).toBe(25);
    });
  });

  describe('setFieldValue', () => {
    it('should set single field value', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item field="name">
            <input data-testid="name-input" />
          </Form.Item>
        </FormWrapper>,
      );
      formRef.current.setFieldValue('name', 'jane');
      await waitFor(() => {
        expect(screen.getByTestId('name-input')).toHaveValue('jane');
      });
    });
  });

  describe('setFieldsValue', () => {
    it('should set multiple fields values', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item field="name">
            <input data-testid="name-input" />
          </Form.Item>
          <Form.Item field="age">
            <input data-testid="age-input" />
          </Form.Item>
        </FormWrapper>,
      );
      formRef.current.setFieldsValue({ name: 'jane', age: 30 });
      await waitFor(() => {
        expect(screen.getByTestId('name-input')).toHaveValue('jane');
        expect(screen.getByTestId('age-input')).toHaveValue('30');
      });
    });
  });

  describe('setFields', () => {
    it('should set fields with value, error, and touched', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item field="name">
            <input data-testid="name-input" />
          </Form.Item>
        </FormWrapper>,
      );
      formRef.current.setFields({
        name: {
          value: 'jane',
          touched: true,
          error: { message: 'custom error' },
        },
      });
      await waitFor(() => {
        expect(screen.getByTestId('name-input')).toHaveValue('jane');
      });
      expect(formRef.current.getFieldError('name').message).toBe(
        'custom error',
      );
    });

    it('should set fields with warning', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item field="name">
            <input data-testid="name-input" />
          </Form.Item>
        </FormWrapper>,
      );
      formRef.current.setFields({
        name: {
          value: 'test',
          warning: 'warning message',
        },
      });
      await waitFor(() => {
        expect(screen.getByTestId('name-input')).toHaveValue('test');
      });
    });
  });

  describe('resetFields', () => {
    it('should reset all fields to initial values', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef} initialValues={{ name: 'initial' }}>
          <Form.Item field="name">
            <input data-testid="name-input" />
          </Form.Item>
        </FormWrapper>,
      );
      formRef.current.setFieldsValue({ name: 'changed' });
      await waitFor(() => {
        expect(screen.getByTestId('name-input')).toHaveValue('changed');
      });
      formRef.current.resetFields();
      await waitFor(() => {
        expect(screen.getByTestId('name-input')).toHaveValue('initial');
      });
    });

    it('should reset specific fields', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper
          formRef={formRef}
          initialValues={{ name: 'initial', age: 20 }}
        >
          <Form.Item field="name">
            <input data-testid="name-input" />
          </Form.Item>
          <Form.Item field="age">
            <input data-testid="age-input" />
          </Form.Item>
        </FormWrapper>,
      );
      formRef.current.setFieldsValue({ name: 'changed', age: 30 });
      formRef.current.resetFields(['name']);
      await waitFor(() => {
        expect(screen.getByTestId('name-input')).toHaveValue('initial');
        expect(screen.getByTestId('age-input')).toHaveValue('30');
      });
    });

    it('should reset single field', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef} initialValues={{ name: 'initial' }}>
          <Form.Item field="name">
            <input data-testid="name-input" />
          </Form.Item>
        </FormWrapper>,
      );
      formRef.current.setFieldsValue({ name: 'changed' });
      formRef.current.resetFields('name');
      await waitFor(() => {
        expect(screen.getByTestId('name-input')).toHaveValue('initial');
      });
    });
  });

  describe('clearFields', () => {
    it('should accept clearFields method', () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef} initialValues={{ name: 'john' }}>
          <Form.Item field="name">
            <input data-testid="name-input" />
          </Form.Item>
        </FormWrapper>,
      );
      formRef.current.clearFields();
      expect(screen.getByTestId('name-input')).toBeInTheDocument();
    });
  });

  describe('submit', () => {
    it('should submit form programmatically', async () => {
      const onSubmit = vi.fn();
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef} onSubmit={onSubmit}>
          <Form.Item field="name" initialValue="john">
            <input data-testid="name-input" />
          </Form.Item>
        </FormWrapper>,
      );
      formRef.current.submit();
      await waitFor(() => {
        expect(onSubmit).toHaveBeenCalledWith(
          expect.objectContaining({ name: 'john' }),
        );
      });
    });
  });

  describe('validate', () => {
    it('should validate all fields and return values', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item field="name" initialValue="john">
            <input data-testid="name-input" />
          </Form.Item>
        </FormWrapper>,
      );
      const values = await formRef.current.validate();
      expect(values.name).toBe('john');
    });

    it('should validate specific fields', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item field="name" initialValue="john">
            <input data-testid="name-input" />
          </Form.Item>
          <Form.Item
            field="age"
            rules={[{ required: true, message: 'age required' }]}
          >
            <input data-testid="age-input" />
          </Form.Item>
        </FormWrapper>,
      );
      const values = await formRef.current.validate(['name']);
      expect(values.name).toBe('john');
    });

    it('should validate with callback', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item field="name" initialValue="john">
            <input data-testid="name-input" />
          </Form.Item>
        </FormWrapper>,
      );
      const result: any = await new Promise((resolve) => {
        formRef.current.validate((errors, values) => {
          resolve({ errors, values });
        });
      });
      expect(result.errors).toBeNull();
      expect(result.values.name).toBe('john');
    });

    it('should validate with options', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item field="name" initialValue="test">
            <input data-testid="name-input" />
          </Form.Item>
        </FormWrapper>,
      );
      const values = await formRef.current.validate({ validateOnly: true });
      expect(values).toBeDefined();
    });

    it('should validate specific fields with callback', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item field="name" initialValue="john">
            <input data-testid="name-input" />
          </Form.Item>
        </FormWrapper>,
      );
      const result: any = await new Promise((resolve) => {
        formRef.current.validate(['name'], (errors, values) => {
          resolve({ errors, values });
        });
      });
      expect(result.errors).toBeNull();
    });

    it('should validate specific fields with options', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item field="name" initialValue="john">
            <input data-testid="name-input" />
          </Form.Item>
        </FormWrapper>,
      );
      const values = await formRef.current.validate(['name'], {
        validateOnly: true,
      });
      expect(values).toBeDefined();
    });

    it('should validate with options and callback', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item field="name" initialValue="john">
            <input data-testid="name-input" />
          </Form.Item>
        </FormWrapper>,
      );
      const result: any = await new Promise((resolve) => {
        formRef.current.validate({ validateOnly: true }, (errors, values) => {
          resolve({ errors, values });
        });
      });
      expect(result.errors).toBeNull();
    });
  });

  describe('getFieldsState', () => {
    it('should get fields state', () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef} initialValues={{ name: 'john' }}>
          <Form.Item field="name">
            <input data-testid="name-input" />
          </Form.Item>
        </FormWrapper>,
      );
      const state = formRef.current.getFieldsState(['name']);
      expect(state.name).toBeDefined();
      expect(state.name.errors).toEqual([]);
      expect(state.name.warnings).toEqual([]);
      expect(state.name.isSubmitting).toBe(false);
      expect(state.name.isTouched).toBeFalsy();
    });

    it('should get all fields state', () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper
          formRef={formRef}
          initialValues={{ name: 'john', age: 25 }}
        >
          <Form.Item field="name">
            <input data-testid="name-input" />
          </Form.Item>
          <Form.Item field="age">
            <input data-testid="age-input" />
          </Form.Item>
        </FormWrapper>,
      );
      const state = formRef.current.getFieldsState();
      expect(state.name).toBeDefined();
      expect(state.age).toBeDefined();
    });
  });

  describe('scrollToField', () => {
    it('should have scrollToField method', () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item field="name">
            <input data-testid="name-input" />
          </Form.Item>
        </FormWrapper>,
      );
      expect(typeof formRef.current.scrollToField).toBe('function');
    });
  });
});
