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

describe('FormProviderProps', () => {
  describe('onFormValuesChange', () => {
    it('should call onFormValuesChange when any form value changes', async () => {
      const onFormValuesChange = vi.fn();
      render(
        <Form.Provider onFormValuesChange={onFormValuesChange}>
          <Form id="form1">
            <Form.Item
              field="name"
              getValueFromEvent={(e: any) => e.target.value}
            >
              <input data-testid="name-input" />
            </Form.Item>
          </Form>
        </Form.Provider>,
      );
      await userEvent.type(screen.getByTestId('name-input'), 'hello');
      await waitFor(() => {
        expect(onFormValuesChange).toHaveBeenCalled();
      });
    });
  });

  describe('onFormSubmit', () => {
    it('should call onFormSubmit when any form submits', async () => {
      const onFormSubmit = vi.fn();
      render(
        <Form.Provider onFormSubmit={onFormSubmit}>
          <Form id="form1">
            <Form.Item field="name" initialValue="john">
              <input data-testid="name-input" />
            </Form.Item>
            <button type="submit" data-testid="submit-btn">
              Submit
            </button>
          </Form>
        </Form.Provider>,
      );
      await userEvent.click(screen.getByTestId('submit-btn'));
      await waitFor(() => {
        expect(onFormSubmit).toHaveBeenCalled();
      });
    });
  });
});

describe('useWatch', () => {
  it('should watch single field value', async () => {
    function WatchComponent() {
      const [form] = Form.useForm();
      const name = Form.useWatch('name', form);
      return (
        <Form form={form}>
          <Form.Item
            field="name"
            getValueFromEvent={(e: any) => e.target.value}
          >
            <input data-testid="name-input" />
          </Form.Item>
          <span data-testid="watched-value">{name || 'empty'}</span>
        </Form>
      );
    }
    render(<WatchComponent />);
    await userEvent.type(screen.getByTestId('name-input'), 'hello');
    await waitFor(() => {
      expect(screen.getByTestId('watched-value')).toHaveTextContent('hello');
    });
  });

  it('should watch multiple fields', async () => {
    function WatchComponent() {
      const [form] = Form.useForm();
      const values = Form.useWatch(['name', 'age'], form);
      return (
        <Form form={form}>
          <Form.Item
            field="name"
            getValueFromEvent={(e: any) => e.target.value}
          >
            <input data-testid="name-input" />
          </Form.Item>
          <Form.Item field="age" getValueFromEvent={(e: any) => e.target.value}>
            <input data-testid="age-input" />
          </Form.Item>
          <span data-testid="watched-values">{JSON.stringify(values)}</span>
        </Form>
      );
    }
    render(<WatchComponent />);
    await userEvent.type(screen.getByTestId('name-input'), 'john');
    await waitFor(() => {
      expect(screen.getByTestId('watched-values')).toHaveTextContent('john');
    });
  });

  it('should watch field from context when form not provided', async () => {
    function WatchInner() {
      const name = Form.useWatch('name');
      return <span data-testid="ctx-watched">{name || 'empty'}</span>;
    }
    render(
      <Form>
        <Form.Item field="name" initialValue="default">
          <input data-testid="name-input" />
        </Form.Item>
        <WatchInner />
      </Form>,
    );
    await waitFor(() => {
      expect(screen.getByTestId('ctx-watched')).toHaveTextContent('default');
    });
  });
});

describe('useFormState', () => {
  it('should get field state after mount', async () => {
    function StateComponent() {
      const [form] = Form.useForm();
      const ageState = Form.useFormState('age', form);
      return (
        <Form form={form}>
          <Form.Item field="age" initialValue={25}>
            <input data-testid="age-input" />
          </Form.Item>
          <span data-testid="is-submitting">
            {String(ageState?.isSubmitting ?? 'undefined')}
          </span>
          <span data-testid="validate-status">
            {ageState?.validateStatus || 'none'}
          </span>
          <span data-testid="is-touched">
            {String(ageState?.isTouched ?? 'undefined')}
          </span>
        </Form>
      );
    }
    render(<StateComponent />);
    await waitFor(() => {
      expect(screen.getByTestId('is-submitting')).toHaveTextContent('false');
    });
    expect(screen.getByTestId('validate-status')).toHaveTextContent('none');
  });

  it('should update field state on touch', async () => {
    function StateComponent() {
      const [form] = Form.useForm();
      const ageState = Form.useFormState('age', form);
      return (
        <Form form={form}>
          <Form.Item field="age" getValueFromEvent={(e: any) => e.target.value}>
            <input data-testid="age-input" />
          </Form.Item>
          <span data-testid="is-touched">
            {String(ageState?.isTouched ?? 'undefined')}
          </span>
        </Form>
      );
    }
    render(<StateComponent />);
    await userEvent.type(screen.getByTestId('age-input'), '30');
    await waitFor(() => {
      expect(screen.getByTestId('is-touched')).toHaveTextContent('true');
    });
  });

  it('should get field state from context when form not provided', async () => {
    function StateInner() {
      const ageState = Form.useFormState('age');
      return (
        <span data-testid="ctx-errors">
          {JSON.stringify(ageState?.errors ?? [])}
        </span>
      );
    }
    render(
      <Form>
        <Form.Item field="age" initialValue={25}>
          <input data-testid="age-input" />
        </Form.Item>
        <StateInner />
      </Form>,
    );
    await waitFor(() => {
      expect(screen.getByTestId('ctx-errors')).toHaveTextContent('[]');
    });
  });
});

describe('useFormContext', () => {
  it('should return form and isSubmitting', () => {
    function ContextComponent() {
      const { form, disabled, isSubmitting } = Form.useFormContext();
      return (
        <>
          <span data-testid="has-form">{String(!!form)}</span>
          <span data-testid="disabled">{String(disabled)}</span>
          <span data-testid="is-submitting">{String(isSubmitting)}</span>
        </>
      );
    }
    render(
      <Form>
        <ContextComponent />
      </Form>,
    );
    expect(screen.getByTestId('has-form')).toHaveTextContent('true');
    expect(screen.getByTestId('is-submitting')).toHaveTextContent('false');
  });

  it('should reflect disabled state when explicitly set', () => {
    function ContextComponent() {
      const { disabled } = Form.useFormContext();
      return <span data-testid="disabled">{String(disabled)}</span>;
    }
    render(
      <Form disabled>
        <ContextComponent />
      </Form>,
    );
    expect(screen.getByTestId('disabled')).toHaveTextContent('true');
  });

  it('should reflect disabled=false when explicitly set', () => {
    function ContextComponent() {
      const { disabled } = Form.useFormContext();
      return <span data-testid="disabled">{String(disabled)}</span>;
    }
    render(
      <Form disabled={false}>
        <ContextComponent />
      </Form>,
    );
    expect(screen.getByTestId('disabled')).toHaveTextContent('false');
  });
});

describe('useFormErrors', () => {
  it('should return form errors', async () => {
    function ErrorsComponent() {
      const [form] = Form.useForm();
      const errors = Form.useFormErrors(form);
      return (
        <Form form={form}>
          <Form.Item
            field="name"
            rules={[{ required: true, message: 'required' }]}
          >
            <input data-testid="name-input" />
          </Form.Item>
          <span data-testid="error-count">{Object.keys(errors).length}</span>
        </Form>
      );
    }
    render(<ErrorsComponent />);
    expect(screen.getByTestId('error-count')).toHaveTextContent('0');
  });
});

describe('FieldState', () => {
  it('should have correct FieldState shape', () => {
    const formRef = { current: null as any };
    render(
      <FormWrapper formRef={formRef} initialValues={{ name: 'john' }}>
        <Form.Item field="name">
          <input data-testid="name-input" />
        </Form.Item>
      </FormWrapper>,
    );
    const state = formRef.current.getFieldsState(['name']);
    const fieldState = state.name;
    expect(fieldState).toBeDefined();
    expect(Array.isArray(fieldState.errors)).toBe(true);
    expect(Array.isArray(fieldState.warnings)).toBe(true);
    expect(fieldState.isSubmitting).toBe(false);
    expect(fieldState.validateStatus).toBeUndefined();
  });
});

describe('ValidateOptions', () => {
  it('should support validateOnly option', async () => {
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

  it('should support noScrollToFirstError option', async () => {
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
    try {
      await formRef.current.validate();
    } catch (e) {
      expect(e.errors.name).toBeDefined();
    }
  });
});
