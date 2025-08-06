import { apium, RequestConfig, RequestResponse, RequestError } from '../src/index';

// Mock fetch for testing
global.fetch = jest.fn();

describe('Apium', () => {
  let api: any;

  beforeEach(() => {
    api = apium.instance({
      baseUrl: 'https://api.example.com'
    });
    jest.clearAllMocks();
  });

  test('should create instance with default config', () => {
    expect(api).toBeDefined();
    expect(typeof api.get).toBe('function');
    expect(typeof api.post).toBe('function');
  });

  test('should make GET request successfully', async () => {
    const mockResponse = { id: 1, name: 'John Doe' };
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      status: 200,
      statusText: 'OK',
      json: async () => mockResponse,
      headers: new Headers({ 'content-type': 'application/json' })
    });

    const result = await api.get('/users/1');
    expect(result.data).toEqual(mockResponse);
    expect(fetch).toHaveBeenCalledWith(
      'https://api.example.com/users/1',
      expect.objectContaining({
        method: 'GET',
        headers: expect.any(Object)
      })
    );
  });

  test('should make POST request successfully', async () => {
    const mockResponse = { id: 1, name: 'John Doe', email: 'john@example.com' };
    const requestData = { name: 'John Doe', email: 'john@example.com' };
    
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      status: 201,
      statusText: 'Created',
      json: async () => mockResponse,
      headers: new Headers({ 'content-type': 'application/json' })
    });

    const result = await api.post('/users', { body: requestData });
    expect(result.data).toEqual(mockResponse);
    expect(fetch).toHaveBeenCalledWith(
      'https://api.example.com/users',
      expect.objectContaining({
        method: 'POST',
        headers: expect.any(Object)
      })
    );
  });

  test('should handle errors correctly', async () => {
    (fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'));

    await expect(api.get('/users/1')).rejects.toThrow('Network error');
  });

  test('should handle query parameters', async () => {
    const mockResponse = [{ id: 1, name: 'John Doe' }];
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      status: 200,
      statusText: 'OK',
      json: async () => mockResponse,
      headers: new Headers({ 'content-type': 'application/json' })
    });

    await api.get('/users', {
      queryParams: {
        page: 1,
        limit: 10,
        search: 'john'
      }
    });

    expect(fetch).toHaveBeenCalledWith(
      'https://api.example.com/users?page=1&limit=10&search=john',
      expect.objectContaining({
        method: 'GET'
      })
    );
  });

  test('should handle path parameters', async () => {
    const mockResponse = { id: 1, name: 'John Doe' };
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      status: 200,
      statusText: 'OK',
      json: async () => mockResponse,
      headers: new Headers({ 'content-type': 'application/json' })
    });

    await api.get('/users/:id', {
      pathParams: {
        id: 1
      }
    });

    expect(fetch).toHaveBeenCalledWith(
      'https://api.example.com/users/1',
      expect.objectContaining({
        method: 'GET'
      })
    );
  });

  test('should handle PUT request', async () => {
    const mockResponse = { id: 1, name: 'Jane Doe', email: 'jane@example.com' };
    const requestData = { name: 'Jane Doe' };
    
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      status: 200,
      statusText: 'OK',
      json: async () => mockResponse,
      headers: new Headers({ 'content-type': 'application/json' })
    });

    const result = await api.put('/users/1', { body: requestData });
    expect(result.data).toEqual(mockResponse);
    expect(fetch).toHaveBeenCalledWith(
      'https://api.example.com/users/1',
      expect.objectContaining({
        method: 'PUT',
        headers: expect.any(Object)
      })
    );
  });

  test('should handle DELETE request', async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      status: 204,
      statusText: 'No Content',
      text: async () => '',
      headers: new Headers()
    });

    const result = await api.delete('/users/1');
    expect(result.status).toBe(204);
    expect(fetch).toHaveBeenCalledWith(
      'https://api.example.com/users/1',
      expect.objectContaining({
        method: 'DELETE',
        headers: expect.any(Object)
      })
    );
  });

  test('should handle PATCH request', async () => {
    const mockResponse = { id: 1, name: 'John Doe', email: 'john@example.com' };
    const requestData = { email: 'john@example.com' };
    
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      status: 200,
      statusText: 'OK',
      json: async () => mockResponse,
      headers: new Headers({ 'content-type': 'application/json' })
    });

    const result = await api.patch('/users/1', { body: requestData });
    expect(result.data).toEqual(mockResponse);
    expect(fetch).toHaveBeenCalledWith(
      'https://api.example.com/users/1',
      expect.objectContaining({
        method: 'PATCH',
        headers: expect.any(Object)
      })
    );
  });
}); 