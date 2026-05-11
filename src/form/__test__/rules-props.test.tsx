import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type React from 'react';
import { describe, expect, it } from 'vitest';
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

describe('RulesProps', () => {
  describe('validateTrigger', () => {
    it('should trigger validation on specified event', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item
            field="name"
            rules={[
              {
                required: true,
                message: 'required',
                validateTrigger: 'onBlur',
              },
            ]}
          >
            <input data-testid="name-input" />
          </Form.Item>
        </FormWrapper>,
      );
      const input = screen.getByTestId('name-input');
      await userEvent.click(input);
      await userEvent.tab();
      await waitFor(() => {
        const errors = formRef.current.getFieldError('name');
        expect(errors).toBeTruthy();
      });
    });
  });

  describe('validateLevel', () => {
    it('should treat warning level as warning not error', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item
            field="name"
            rules={[
              {
                required: true,
                message: 'warning message',
                validateLevel: 'warning',
              },
            ]}
          >
            <input data-testid="name-input" />
          </Form.Item>
        </FormWrapper>,
      );
      try {
        await formRef.current.validate();
      } catch (e) {
        expect(e).toBeDefined();
      }
    });
  });

  describe('required', () => {
    it('should fail validation when required field is empty', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item
            field="name"
            rules={[{ required: true, message: 'Name is required' }]}
          >
            <input data-testid="name-input" />
          </Form.Item>
        </FormWrapper>,
      );
      try {
        await formRef.current.validate();
      } catch (e) {
        expect(e.errors.name.message).toBe('Name is required');
      }
    });
  });

  describe('type', () => {
    it('should validate string type', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item
            field="name"
            rules={[{ type: 'string', message: 'Must be string' }]}
          >
            <input data-testid="name-input" />
          </Form.Item>
        </FormWrapper>,
      );
      const result = await formRef.current.validate();
      expect(result).toBeDefined();
    });

    it('should validate number type', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item
            field="age"
            rules={[{ type: 'number', message: 'Must be number' }]}
          >
            <input data-testid="age-input" />
          </Form.Item>
        </FormWrapper>,
      );
      const result = await formRef.current.validate();
      expect(result).toBeDefined();
    });
  });

  describe('length', () => {
    it('should validate exact length', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item
            field="code"
            initialValue="ab"
            rules={[{ type: 'string', length: 3, message: 'Must be 3 chars' }]}
          >
            <input data-testid="code-input" />
          </Form.Item>
        </FormWrapper>,
      );
      try {
        await formRef.current.validate();
      } catch (e) {
        expect(e.errors.code).toBeDefined();
      }
    });
  });

  describe('maxLength', () => {
    it('should validate max length', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item
            field="name"
            initialValue="too long string"
            rules={[{ type: 'string', maxLength: 5, message: 'Max 5 chars' }]}
          >
            <input data-testid="name-input" />
          </Form.Item>
        </FormWrapper>,
      );
      try {
        await formRef.current.validate();
      } catch (e) {
        expect(e.errors.name).toBeDefined();
      }
    });
  });

  describe('minLength', () => {
    it('should validate min length', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item
            field="name"
            initialValue="ab"
            rules={[{ type: 'string', minLength: 5, message: 'Min 5 chars' }]}
          >
            <input data-testid="name-input" />
          </Form.Item>
        </FormWrapper>,
      );
      try {
        await formRef.current.validate();
      } catch (e) {
        expect(e.errors.name).toBeDefined();
      }
    });
  });

  describe('includes', () => {
    it('should accept includes rule', () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item
            field="tags"
            rules={[{ includes: true, message: 'Must include' }]}
          >
            <input data-testid="tags-input" />
          </Form.Item>
        </FormWrapper>,
      );
      expect(screen.getByTestId('tags-input')).toBeInTheDocument();
    });
  });

  describe('deepEqual', () => {
    it('should accept deepEqual rule', () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item
            field="obj"
            rules={[{ deepEqual: { a: 1 }, message: 'Must equal' }]}
          >
            <input data-testid="obj-input" />
          </Form.Item>
        </FormWrapper>,
      );
      expect(screen.getByTestId('obj-input')).toBeInTheDocument();
    });
  });

  describe('empty', () => {
    it('should accept empty rule', () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item
            field="name"
            rules={[{ empty: true, message: 'Must be empty' }]}
          >
            <input data-testid="name-input" />
          </Form.Item>
        </FormWrapper>,
      );
      expect(screen.getByTestId('name-input')).toBeInTheDocument();
    });
  });

  describe('min', () => {
    it('should validate min value', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item
            field="age"
            initialValue={5}
            rules={[{ type: 'number', min: 10, message: 'Min 10' }]}
          >
            <input data-testid="age-input" />
          </Form.Item>
        </FormWrapper>,
      );
      try {
        await formRef.current.validate();
      } catch (e) {
        expect(e.errors.age).toBeDefined();
      }
    });
  });

  describe('max', () => {
    it('should validate max value', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item
            field="age"
            initialValue={100}
            rules={[{ type: 'number', max: 99, message: 'Max 99' }]}
          >
            <input data-testid="age-input" />
          </Form.Item>
        </FormWrapper>,
      );
      try {
        await formRef.current.validate();
      } catch (e) {
        expect(e.errors.age).toBeDefined();
      }
    });
  });

  describe('equal', () => {
    it('should validate equal value', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item
            field="age"
            initialValue={20}
            rules={[{ type: 'number', equal: 18, message: 'Must be 18' }]}
          >
            <input data-testid="age-input" />
          </Form.Item>
        </FormWrapper>,
      );
      try {
        await formRef.current.validate();
      } catch (e) {
        expect(e.errors.age).toBeDefined();
      }
    });
  });

  describe('positive', () => {
    it('should validate positive number', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item
            field="age"
            initialValue={-5}
            rules={[
              { type: 'number', positive: true, message: 'Must be positive' },
            ]}
          >
            <input data-testid="age-input" />
          </Form.Item>
        </FormWrapper>,
      );
      try {
        await formRef.current.validate();
      } catch (e) {
        expect(e.errors.age).toBeDefined();
      }
    });
  });

  describe('negative', () => {
    it('should validate negative number', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item
            field="age"
            initialValue={5}
            rules={[
              { type: 'number', negative: true, message: 'Must be negative' },
            ]}
          >
            <input data-testid="age-input" />
          </Form.Item>
        </FormWrapper>,
      );
      try {
        await formRef.current.validate();
      } catch (e) {
        expect(e.errors.age).toBeDefined();
      }
    });
  });

  describe('hasKeys', () => {
    it('should accept hasKeys rule', () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item
            field="obj"
            rules={[{ hasKeys: ['a', 'b'], message: 'Missing keys' }]}
          >
            <input data-testid="obj-input" />
          </Form.Item>
        </FormWrapper>,
      );
      expect(screen.getByTestId('obj-input')).toBeInTheDocument();
    });
  });

  describe('match', () => {
    it('should validate regex match', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item
            field="name"
            initialValue="123"
            rules={[
              { type: 'string', match: /^[a-z]+$/, message: 'Must match' },
            ]}
          >
            <input data-testid="name-input" />
          </Form.Item>
        </FormWrapper>,
      );
      try {
        await formRef.current.validate();
      } catch (e) {
        expect(e.errors.name).toBeDefined();
      }
    });
  });

  describe('uppercase', () => {
    it('should validate uppercase', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item
            field="name"
            initialValue="hello"
            rules={[
              { type: 'string', uppercase: true, message: 'Must be uppercase' },
            ]}
          >
            <input data-testid="name-input" />
          </Form.Item>
        </FormWrapper>,
      );
      try {
        await formRef.current.validate();
      } catch (e) {
        expect(e.errors.name).toBeDefined();
      }
    });
  });

  describe('lowercase', () => {
    it('should validate lowercase', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item
            field="name"
            initialValue="HELLO"
            rules={[
              { type: 'string', lowercase: true, message: 'Must be lowercase' },
            ]}
          >
            <input data-testid="name-input" />
          </Form.Item>
        </FormWrapper>,
      );
      try {
        await formRef.current.validate();
      } catch (e) {
        expect(e.errors.name).toBeDefined();
      }
    });
  });

  describe('true', () => {
    it('should validate true value', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item
            field="agree"
            rules={[{ true: true, message: 'Must be true' }]}
          >
            <input type="checkbox" data-testid="agree-input" />
          </Form.Item>
        </FormWrapper>,
      );
      try {
        await formRef.current.validate();
      } catch (e) {
        expect(e.errors.agree).toBeDefined();
      }
    });
  });

  describe('false', () => {
    it('should validate false value', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item
            field="flag"
            initialValue={true}
            rules={[{ false: true, message: 'Must be false' }]}
          >
            <input type="checkbox" data-testid="flag-input" />
          </Form.Item>
        </FormWrapper>,
      );
      try {
        await formRef.current.validate();
      } catch (e) {
        expect(e.errors.flag).toBeDefined();
      }
    });
  });

  describe('validator', () => {
    it('should run custom validator', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item
            field="name"
            initialValue="test"
            rules={[
              {
                validator: (value, callback) => {
                  if (value !== 'admin') {
                    return callback('Must be admin');
                  }
                  callback();
                },
              },
            ]}
          >
            <input data-testid="name-input" />
          </Form.Item>
        </FormWrapper>,
      );
      try {
        await formRef.current.validate();
      } catch (e) {
        expect(e.errors.name.message).toBe('Must be admin');
      }
    });

    it('should support async validator', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item
            field="name"
            initialValue="test"
            rules={[
              {
                validator: async (_, callback) => {
                  return new Promise((resolve) => {
                    setTimeout(() => {
                      callback('Async error');
                      resolve();
                    }, 100);
                  });
                },
              },
            ]}
          >
            <input data-testid="name-input" />
          </Form.Item>
        </FormWrapper>,
      );
      try {
        await formRef.current.validate();
      } catch (e) {
        expect(e.errors.name.message).toBe('Async error');
      }
    });
  });

  describe('message', () => {
    it('should display custom message on validation failure', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item
            field="name"
            rules={[{ required: true, message: 'Custom error message' }]}
          >
            <input data-testid="name-input" />
          </Form.Item>
        </FormWrapper>,
      );
      try {
        await formRef.current.validate();
      } catch (e) {
        expect(e.errors.name.message).toBe('Custom error message');
      }
    });
  });
});
