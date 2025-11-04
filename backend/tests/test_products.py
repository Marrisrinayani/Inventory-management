def test_create_and_list_products(client):
    r = client.post('/api/products', json={'sku':'SKU1','name':'Test Product','price':10,'quantity':5})
    assert r.status_code == 201
    data = r.get_json()
    assert 'id' in data

    r = client.get('/api/products')
    assert r.status_code == 200
    products = r.get_json()
    assert any(p['sku']=='SKU1' for p in products)
