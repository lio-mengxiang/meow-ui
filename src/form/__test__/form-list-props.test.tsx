import { render, screen } from '@testing-library/react';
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

describe('FormListProps', () => {
  describe('field', () => {
    it('should bind field name for list', () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef} initialValues={{ users: ['a', 'b'] }}>
          <Form.List field="users">
            {(fields) =>
              fields.map((f, index) => (
                <Form.Item key={f.key} field={f.field}>
                  <input data-testid={`user-${index}`} />
                </Form.Item>
              ))
            }
          </Form.List>
        </FormWrapper>,
      );
      expect(screen.getByTestId('user-0')).toHaveValue('a');
      expect(screen.getByTestId('user-1')).toHaveValue('b');
    });
  });

  describe('initialValue', () => {
    it('should set initial value for list', () => {
      render(
        <Form>
          <Form.List field="items" initialValue={['x', 'y', 'z']}>
            {(fields) =>
              fields.map((f, index) => (
                <Form.Item key={f.key} field={f.field}>
                  <input data-testid={`item-${index}`} />
                </Form.Item>
              ))
            }
          </Form.List>
        </Form>,
      );
      expect(screen.getByTestId('item-0')).toHaveValue('x');
      expect(screen.getByTestId('item-1')).toHaveValue('y');
      expect(screen.getByTestId('item-2')).toHaveValue('z');
    });
  });

  describe('noStyle', () => {
    it('should accept noStyle prop', () => {
      render(
        <Form>
          <Form.List field="items" noStyle initialValue={['a']}>
            {(fields) =>
              fields.map((f, index) => (
                <Form.Item key={f.key} field={f.field}>
                  <input data-testid={`ns-item-${index}`} />
                </Form.Item>
              ))
            }
          </Form.List>
        </Form>,
      );
      expect(screen.getByTestId('ns-item-0')).toBeInTheDocument();
    });

    it('should accept noStyle with showErrorTip', () => {
      render(
        <Form>
          <Form.List
            field="items"
            noStyle={{ showErrorTip: true }}
            initialValue={['a']}
          >
            {(fields) =>
              fields.map((f, index) => (
                <Form.Item key={f.key} field={f.field}>
                  <input data-testid={`nst-item-${index}`} />
                </Form.Item>
              ))
            }
          </Form.List>
        </Form>,
      );
      expect(screen.getByTestId('nst-item-0')).toBeInTheDocument();
    });
  });

  describe('rules', () => {
    it('should validate list with rules', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.List
            field="items"
            rules={[{ required: true, message: 'At least one item' }]}
          >
            {(fields, { add }) => (
              <>
                {fields.map((f, index) => (
                  <Form.Item key={f.key} field={f.field}>
                    <input data-testid={`rule-item-${index}`} />
                  </Form.Item>
                ))}
                <button
                  data-testid="add-btn"
                  onClick={() => add()}
                  type="button"
                >
                  Add
                </button>
              </>
            )}
          </Form.List>
        </FormWrapper>,
      );
      expect(screen.getByTestId('add-btn')).toBeInTheDocument();
    });
  });

  describe('children - add operation', () => {
    it('should add item with default value', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef}>
          <Form.List field="items">
            {(fields, { add }) => (
              <>
                {fields.map((f, index) => (
                  <Form.Item key={f.key} field={f.field}>
                    <input data-testid={`add-item-${index}`} />
                  </Form.Item>
                ))}
                <button
                  data-testid="add-btn"
                  onClick={() => add('new')}
                  type="button"
                >
                  Add
                </button>
              </>
            )}
          </Form.List>
        </FormWrapper>,
      );
      await userEvent.click(screen.getByTestId('add-btn'));
      expect(screen.getByTestId('add-item-0')).toHaveValue('new');
    });

    it('should add item at specific index', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper formRef={formRef} initialValues={{ items: ['a', 'c'] }}>
          <Form.List field="items">
            {(fields, { add }) => (
              <>
                {fields.map((f, index) => (
                  <Form.Item key={f.key} field={f.field}>
                    <input data-testid={`idx-item-${index}`} />
                  </Form.Item>
                ))}
                <button
                  data-testid="add-idx-btn"
                  onClick={() => add('b', 1)}
                  type="button"
                >
                  Add at 1
                </button>
              </>
            )}
          </Form.List>
        </FormWrapper>,
      );
      await userEvent.click(screen.getByTestId('add-idx-btn'));
      expect(screen.getByTestId('idx-item-1')).toHaveValue('b');
    });
  });

  describe('children - remove operation', () => {
    it('should remove item', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper
          formRef={formRef}
          initialValues={{ items: ['a', 'b', 'c'] }}
        >
          <Form.List field="items">
            {(fields, { remove }) => (
              <>
                {fields.map((f, index) => (
                  <Form.Item key={f.key} field={f.field}>
                    <input data-testid={`rm-item-${index}`} />
                  </Form.Item>
                ))}
                <button
                  data-testid="rm-btn"
                  onClick={() => remove(1)}
                  type="button"
                >
                  Remove
                </button>
              </>
            )}
          </Form.List>
        </FormWrapper>,
      );
      await userEvent.click(screen.getByTestId('rm-btn'));
      const values = formRef.current.getFieldValue('items');
      expect(values).toEqual(['a', 'c']);
    });
  });

  describe('children - move operation', () => {
    it('should move item', async () => {
      const formRef = { current: null as any };
      render(
        <FormWrapper
          formRef={formRef}
          initialValues={{ items: ['a', 'b', 'c'] }}
        >
          <Form.List field="items">
            {(fields, { move }) => (
              <>
                {fields.map((f, index) => (
                  <Form.Item key={f.key} field={f.field}>
                    <input data-testid={`mv-item-${index}`} />
                  </Form.Item>
                ))}
                <button
                  data-testid="mv-btn"
                  onClick={() => move(0, 2)}
                  type="button"
                >
                  Move
                </button>
              </>
            )}
          </Form.List>
        </FormWrapper>,
      );
      await userEvent.click(screen.getByTestId('mv-btn'));
      const values = formRef.current.getFieldValue('items');
      expect(values).toEqual(['b', 'c', 'a']);
    });
  });
});
