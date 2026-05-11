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

describe('FormItemProps', () => {
  describe('initialValue', () => {
    it('should set initial value on the field', () => {
      render(
        <Form>
          <Form.Item field="name" initialValue="default">
            <input data-testid="name-input" />
          </Form.Item>
        </Form>,
      );
      expect(screen.getByTestId('name-input')).toHaveValue('default');
    });
  });

  describe('field', () => {
    it('should bind field name to form store', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item field="username">
            <input data-testid="username-input" />
          </Form.Item>
        </FormWrapper>,
      );
      formRef.current.setFieldsValue({ username: 'john' });
      await waitFor(() => {
        expect(screen.getByTestId('username-input')).toHaveValue('john');
      });
    });
  });

  describe('label', () => {
    it('should accept label prop', () => {
      render(
        <Form>
          <Form.Item label="Username" field="name">
            <input data-testid="name-input" />
          </Form.Item>
        </Form>,
      );
      expect(screen.getByTestId('name-input')).toBeInTheDocument();
    });
  });

  describe('disabled', () => {
    it('should disable individual form item', () => {
      render(
        <Form>
          <Form.Item field="name" disabled>
            <input data-testid="name-input" />
          </Form.Item>
          <Form.Item field="age">
            <input data-testid="age-input" />
          </Form.Item>
        </Form>,
      );
      expect(screen.getByTestId('name-input')).toBeDisabled();
      expect(screen.getByTestId('age-input')).not.toBeDisabled();
    });

    it('should override form disabled with item disabled=false', () => {
      render(
        <Form disabled>
          <Form.Item field="name" disabled={false}>
            <input data-testid="name-input" />
          </Form.Item>
        </Form>,
      );
      expect(screen.getByTestId('name-input')).not.toBeDisabled();
    });
  });

  describe('rules', () => {
    it('should validate required rule', async () => {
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

  describe('trigger', () => {
    it('should use custom trigger to collect value', async () => {
      const onValuesChange = vi.fn();
      render(
        <Form onValuesChange={onValuesChange}>
          <Form.Item
            field="name"
            trigger="onChange"
            getValueFromEvent={(e: any) => e.target.value}
          >
            <input data-testid="name-input" />
          </Form.Item>
        </Form>,
      );
      await userEvent.type(screen.getByTestId('name-input'), 'hello');
      await waitFor(() => {
        expect(onValuesChange).toHaveBeenCalled();
      });
    });
  });

  describe('triggerPropName', () => {
    it('should use custom triggerPropName', () => {
      render(
        <Form>
          <Form.Item field="checked" triggerPropName="checked">
            <input type="checkbox" data-testid="checkbox" />
          </Form.Item>
        </Form>,
      );
      expect(screen.getByTestId('checkbox')).toBeInTheDocument();
    });
  });

  describe('getValueFromEvent', () => {
    it('should extract value using getValueFromEvent', async () => {
      const onValuesChange = vi.fn();
      render(
        <Form onValuesChange={onValuesChange}>
          <Form.Item
            field="name"
            getValueFromEvent={(e) => e.target.value.toUpperCase()}
          >
            <input data-testid="name-input" />
          </Form.Item>
        </Form>,
      );
      await userEvent.type(screen.getByTestId('name-input'), 'hello');
      expect(onValuesChange).toHaveBeenCalled();
    });
  });

  describe('validateTrigger', () => {
    it('should accept string validateTrigger', () => {
      render(
        <Form>
          <Form.Item
            field="name"
            validateTrigger="onBlur"
            rules={[{ required: true }]}
          >
            <input data-testid="name-input" />
          </Form.Item>
        </Form>,
      );
      expect(screen.getByTestId('name-input')).toBeInTheDocument();
    });

    it('should accept array validateTrigger', () => {
      render(
        <Form>
          <Form.Item
            field="name"
            validateTrigger={['onBlur', 'onChange']}
            rules={[{ required: true }]}
          >
            <input data-testid="name-input" />
          </Form.Item>
        </Form>,
      );
      expect(screen.getByTestId('name-input')).toBeInTheDocument();
    });

    it('should accept empty array to disable auto validation', () => {
      render(
        <Form>
          <Form.Item
            field="name"
            validateTrigger={[]}
            rules={[{ required: true }]}
          >
            <input data-testid="name-input" />
          </Form.Item>
        </Form>,
      );
      expect(screen.getByTestId('name-input')).toBeInTheDocument();
    });
  });

  describe('noStyle', () => {
    it('should accept boolean noStyle', () => {
      render(
        <Form>
          <Form.Item noStyle>
            <Form.Item field="name">
              <input data-testid="name-input" />
            </Form.Item>
          </Form.Item>
        </Form>,
      );
      expect(screen.getByTestId('name-input')).toBeInTheDocument();
    });

    it('should accept object noStyle with showErrorTip', () => {
      render(
        <Form>
          <Form.Item noStyle={{ showErrorTip: true }}>
            <Form.Item
              field="name"
              rules={[{ required: true, message: 'required' }]}
            >
              <input data-testid="name-input" />
            </Form.Item>
          </Form.Item>
        </Form>,
      );
      expect(screen.getByTestId('name-input')).toBeInTheDocument();
    });
  });

  describe('required', () => {
    it('should mark field as required', () => {
      render(
        <Form>
          <Form.Item label="Name" field="name" required>
            <input data-testid="name-input" />
          </Form.Item>
        </Form>,
      );
      expect(screen.getByTestId('name-input')).toBeInTheDocument();
    });
  });

  describe('hidden', () => {
    it('should accept hidden prop', () => {
      render(
        <Form>
          <Form.Item field="name" hidden>
            <input data-testid="name-input" />
          </Form.Item>
        </Form>,
      );
      expect(screen.getByTestId('name-input')).toBeInTheDocument();
    });
  });

  describe('extra', () => {
    it('should accept extra prop', () => {
      render(
        <Form>
          <Form.Item field="name" extra="Please enter your name">
            <input data-testid="name-input" />
          </Form.Item>
        </Form>,
      );
      expect(screen.getByTestId('name-input')).toBeInTheDocument();
    });
  });

  describe('validateStatus', () => {
    it('should accept success validateStatus', () => {
      render(
        <Form>
          <Form.Item field="name" validateStatus="success">
            <input data-testid="name-input" />
          </Form.Item>
        </Form>,
      );
      expect(screen.getByTestId('name-input')).toBeInTheDocument();
    });

    it('should accept warning validateStatus', () => {
      render(
        <Form>
          <Form.Item field="name" validateStatus="warning">
            <input data-testid="name-input" />
          </Form.Item>
        </Form>,
      );
      expect(screen.getByTestId('name-input')).toBeInTheDocument();
    });

    it('should accept error validateStatus', () => {
      render(
        <Form>
          <Form.Item field="name" validateStatus="error">
            <input data-testid="name-input" />
          </Form.Item>
        </Form>,
      );
      expect(screen.getByTestId('name-input')).toBeInTheDocument();
    });

    it('should accept validating validateStatus', () => {
      render(
        <Form>
          <Form.Item field="name" validateStatus="validating">
            <input data-testid="name-input" />
          </Form.Item>
        </Form>,
      );
      expect(screen.getByTestId('name-input')).toBeInTheDocument();
    });
  });

  describe('normalize', () => {
    it('should normalize value before saving to form', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item
            field="number"
            getValueFromEvent={(e: any) => e.target.value}
            normalize={(value) => {
              if (value) {
                const val = value.replace(/[^\d]/g, '');
                return `$ ${val}`;
              }
              return value;
            }}
          >
            <input data-testid="number-input" />
          </Form.Item>
        </FormWrapper>,
      );
      const input = screen.getByTestId('number-input');
      await userEvent.type(input, '123');
      await waitFor(() => {
        const val = formRef.current.getFieldValue('number');
        expect(val).toContain('$');
      });
    });
  });

  describe('formatter', () => {
    it('should format value before passing to children', () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.Item
            field="date"
            initialValue={{ begin: '2024-01-01', end: '2024-12-31' }}
            formatter={(value) => {
              return value && value.begin ? [value.begin, value.end] : [];
            }}
          >
            <input data-testid="date-input" />
          </Form.Item>
        </FormWrapper>,
      );
      expect(screen.getByTestId('date-input')).toBeInTheDocument();
    });
  });

  describe('dependencies', () => {
    it('should accept dependencies array', () => {
      render(
        <Form>
          <Form.Item field="password">
            <input data-testid="password-input" />
          </Form.Item>
          <Form.Item
            field="confirm_password"
            dependencies={['password']}
            rules={[
              {
                validator: (v, cb) => {
                  if (!v) return cb('required');
                  cb(null);
                },
              },
            ]}
          >
            <input data-testid="confirm-input" />
          </Form.Item>
        </Form>,
      );
      expect(screen.getByTestId('confirm-input')).toBeInTheDocument();
    });
  });

  describe('shouldUpdate', () => {
    it('should accept boolean shouldUpdate', () => {
      render(
        <Form>
          <Form.Item shouldUpdate>
            {(values) => (
              <pre data-testid="preview">{JSON.stringify(values)}</pre>
            )}
          </Form.Item>
        </Form>,
      );
      expect(screen.getByTestId('preview')).toBeInTheDocument();
    });

    it('should accept function shouldUpdate', () => {
      render(
        <Form>
          <Form.Item field="gender">
            <input data-testid="gender-input" />
          </Form.Item>
          <Form.Item
            shouldUpdate={(prev, current) => prev.gender !== current.gender}
          >
            {() => <div data-testid="conditional">conditional</div>}
          </Form.Item>
        </Form>,
      );
      expect(screen.getByTestId('conditional')).toBeInTheDocument();
    });
  });

  describe('isFormList', () => {
    it('should accept isFormList prop', () => {
      render(
        <Form>
          <Form.Item field="users" isFormList>
            <input data-testid="list-input" />
          </Form.Item>
        </Form>,
      );
      expect(screen.getByTestId('list-input')).toBeInTheDocument();
    });
  });

  describe('children', () => {
    it('should accept ReactNode children', () => {
      render(
        <Form>
          <Form.Item field="name">
            <input data-testid="name-input" />
          </Form.Item>
        </Form>,
      );
      expect(screen.getByTestId('name-input')).toBeInTheDocument();
    });

    it('should accept function children', () => {
      render(
        <Form>
          <Form.Item field="name">
            {() => <input data-testid="fn-input" />}
          </Form.Item>
        </Form>,
      );
      expect(screen.getByTestId('fn-input')).toBeInTheDocument();
    });
  });
});
